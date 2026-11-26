/**
 * English Play - Google Apps Script 웹앱 백엔드
 *
 * [초기 설정 방법]
 * 1. 마스터 구글 스프레드시트를 생성한 뒤 [확장 프로그램] -> [Apps Script]를 엽니다.
 * 2. 이 파일(Code.gs)과 legacy_data.gs 내용을 프로젝트에 붙여넣습니다.
 * 3. [프로젝트 설정] -> [스크립트 속성]에 ADMIN_PIN (예: 1234) 을 등록합니다.
 * 4. 기존 단어장 이관: 상단 함수 선택에서 `importLegacyDatasets`를 선택해 1회 실행합니다.
 * 5. [배포] -> [새 배포] -> 유형: [웹 앱], 액세스 권한: [모든 사용자]로 배포하고
 *    발급된 웹앱 URL을 프론트엔드 `.env`의 `VITE_GAS_WEBAPP_URL`에 입력합니다.
 */

// 단어장 목록에서 제외할 시스템/메타 시트 접두사
const IGNORED_SHEET_PREFIXES = ['_', '설정', '메타', '시트1', 'Sheet'];
const HISTORY_SHEET_NAME = '_history';
const HISTORY_HEADERS = ['id', 'date', 'sourceName', 'methodLabel', 'correct', 'total', 'ratio', 'wrongWordsJson'];
const PROFILE_SHEET_NAME = '_profile';
const PROFILE_HEADERS = ['key', 'profileJson', 'updatedAt'];
const DEFAULT_PROFILE_DATA = {
  coins: 0,
  xp: 0,
  happiness: 80,
  ownedItems: ['bg_meadow'],
  equipped: { head: null, eyes: null, prop: null, bg: 'bg_meadow' },
  lastCheckInDate: null,
  streak: 0,
  bestStreak: 0,
  dailyDate: '',
  dailyStats: { dailyTests: 0, dailyPerfects: 0, dailyReviews: 0 },
  claimedQuests: [],
  stats: { totalTests: 0, totalPerfects: 0, totalWordsSolved: 0 },
  unlockedAchievements: [],
  solvedWordList: [],
  updatedAt: 0,
};

/**
 * JSON 응답 생성 헬퍼
 */
function createJsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 단어장 시트 여부 판별
 */
function isWordbookSheet(sheetName) {
  return !IGNORED_SHEET_PREFIXES.some(prefix => sheetName.startsWith(prefix));
}

/**
 * 특정 시트에서 [단어, 뜻] 목록 추출
 */
function readWordsFromSheet(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  const values = sheet.getRange(1, 1, lastRow, Math.max(2, sheet.getLastColumn())).getValues();
  if (values.length < 2) return [];

  // 헤더 행(1행)에서 단어/뜻 열 인덱스 탐색 (기본 0, 1)
  const header = values[0].map(cell => String(cell).trim().toLowerCase());
  let wordCol = header.findIndex(h => h === '단어' || h === 'word');
  let meaningCol = header.findIndex(h => h === '뜻' || h === 'meaning');
  if (wordCol === -1) wordCol = 0;
  if (meaningCol === -1) meaningCol = 1;

  const words = [];
  for (let i = 1; i < values.length; i++) {
    const rawWord = String(values[i][wordCol] ?? '').trim();
    if (!rawWord) continue;
    const rawMeaning = String(values[i][meaningCol] ?? '').trim();
    words.push({
      word: rawWord,
      meaning: rawMeaning,
    });
  }
  return words;
}

/**
 * 학습 기록 시트(_history) 조회 또는 생성
 */
function getOrCreateHistorySheet(ss) {
  let sheet = ss.getSheetByName(HISTORY_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(HISTORY_SHEET_NAME);
    sheet.getRange(1, 1, 1, HISTORY_HEADERS.length).setValues([HISTORY_HEADERS]);
    sheet.getRange(1, 1, 1, HISTORY_HEADERS.length).setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * 프로필 시트(_profile) 조회 또는 생성
 */
function getOrCreateProfileSheet(ss) {
  let sheet = ss.getSheetByName(PROFILE_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(PROFILE_SHEET_NAME);
    sheet.getRange(1, 1, 1, PROFILE_HEADERS.length).setValues([PROFILE_HEADERS]);
    sheet.getRange(1, 1, 1, PROFILE_HEADERS.length).setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * [수동 실행용] 카피바라 게임 프로필(_profile)을 초기 상태로 리셋
 * Apps Script 편집기에서 이 함수를 선택해 실행하면 시트 데이터가 초기화됩니다.
 */
function resetProfileToInitial() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateProfileSheet(ss);
  const initialProfile = Object.assign({}, DEFAULT_PROFILE_DATA, { updatedAt: Date.now() });
  const row = ['default', JSON.stringify(initialProfile), new Date().toISOString()];
  sheet.getRange(2, 1, 1, PROFILE_HEADERS.length).setValues([row]);
  Logger.log('프로필이 초기 상태로 리셋되었습니다.');
}

/**
 * GET 요청 처리
 * - ?action=list : 단어장 시트 목록 조회
 * - ?action=words&sheet=시트명 : 특정 시트 단어 조회
 * - ?action=all : 전체 시트 및 단어 일괄 조회 (로컬 dictionary 동기화용)
 * - ?action=history : 저장된 학습 기록(_history) 조회
 * - ?action=profile : 카피바라 게임 프로필(_profile) 조회
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || 'list';
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'profile') {
      const profileSheet = ss.getSheetByName(PROFILE_SHEET_NAME);
      if (!profileSheet || profileSheet.getLastRow() < 2) {
        return createJsonResponse({ ok: true, profile: null });
      }
      const rawJson = String(profileSheet.getRange(2, 2).getValue() || '').trim();
      let profile = null;
      try {
        profile = rawJson ? JSON.parse(rawJson) : null;
      } catch (err) {
        profile = null;
      }
      return createJsonResponse({ ok: true, profile: profile });
    }

    if (action === 'history') {
      const historySheet = ss.getSheetByName(HISTORY_SHEET_NAME);
      if (!historySheet || historySheet.getLastRow() < 2) {
        return createJsonResponse({ ok: true, records: [] });
      }
      const rows = historySheet.getRange(2, 1, historySheet.getLastRow() - 1, HISTORY_HEADERS.length).getValues();
      const records = rows
        .filter(r => String(r[0] || '').trim() !== '')
        .map(r => {
          let wrongWords = [];
          try {
            wrongWords = r[7] ? JSON.parse(String(r[7])) : [];
          } catch (parseErr) {
            wrongWords = [];
          }
          return {
            id: String(r[0]),
            date: r[1] instanceof Date ? r[1].toISOString() : String(r[1]),
            sourceName: String(r[2] || ''),
            methodLabel: String(r[3] || ''),
            correct: Number(r[4] || 0),
            total: Number(r[5] || 0),
            ratio: Number(r[6] || 0),
            wrongWords: wrongWords,
            savedToSheet: true,
          };
        })
        .sort((a, b) => String(b.date).localeCompare(String(a.date)));

      return createJsonResponse({ ok: true, records: records });
    }

    if (action === 'words') {
      const sheetName = params.sheet;
      if (!sheetName) {
        return createJsonResponse({ ok: false, error: 'sheet 파라미터가 필요합니다.' });
      }
      const sheet = ss.getSheetByName(sheetName);
      if (!sheet) {
        return createJsonResponse({ ok: false, error: `'${sheetName}' 시트를 찾을 수 없습니다.` });
      }
      return createJsonResponse({
        ok: true,
        sheet: sheetName,
        words: readWordsFromSheet(sheet),
      });
    }

    const sheets = ss.getSheets().filter(s => isWordbookSheet(s.getName()));

    if (action === 'all') {
      const allData = sheets.map(s => ({
        name: s.getName(),
        words: readWordsFromSheet(s),
      }));
      return createJsonResponse({ ok: true, sheets: allData });
    }

    // 기본(list): 시트 이름 내림차순 정렬 (최신 날짜 시트가 상단에 오도록)
    const list = sheets
      .map(s => {
        const name = s.getName();
        const wordCount = Math.max(0, s.getLastRow() - 1);
        return {
          name: name,
          wordCount: wordCount,
        };
      })
      .sort((a, b) => b.name.localeCompare(a.name));

    return createJsonResponse({ ok: true, sheets: list });
  } catch (err) {
    return createJsonResponse({ ok: false, error: err.message || String(err) });
  }
}

/**
 * POST 요청 처리 (신규 시트 단어장 등록)
 * 브라우저 CORS preflight 회피를 위해 text/plain JSON 문자열로 수신
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({ ok: false, error: '요청 본문이 비어 있습니다.' });
    }

    const body = JSON.parse(e.postData.contents);
    const action = body.action || 'createSheet';

    // 게임 프로필 저장 (PIN 없이 저장 가능)
    if (action === 'saveProfile') {
      const profile = body.profile;
      if (!profile || typeof profile !== 'object') {
        return createJsonResponse({ ok: false, error: '저장할 프로필(profile)이 올바르지 않습니다.' });
      }
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = getOrCreateProfileSheet(ss);
      const row = ['default', JSON.stringify(profile), new Date().toISOString()];
      sheet.getRange(2, 1, 1, PROFILE_HEADERS.length).setValues([row]);
      return createJsonResponse({ ok: true });
    }

    // 학습 기록 저장 (PIN 없이 저장 가능)
    if (action === 'saveHistory') {
      const record = body.record;
      if (!record || !record.id) {
        return createJsonResponse({ ok: false, error: '저장할 학습 기록(record)이 올바르지 않습니다.' });
      }
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = getOrCreateHistorySheet(ss);

      // 동일 id 중복 저장 방지
      const lastRow = sheet.getLastRow();
      if (lastRow >= 2) {
        const existingIds = sheet.getRange(2, 1, lastRow - 1, 1).getValues().map(r => String(r[0]));
        if (existingIds.includes(String(record.id))) {
          return createJsonResponse({ ok: true, id: String(record.id), duplicated: true });
        }
      }

      const row = [
        String(record.id),
        String(record.date || new Date().toISOString()),
        String(record.sourceName || ''),
        String(record.methodLabel || ''),
        Number(record.correct || 0),
        Number(record.total || 0),
        Number(record.ratio || 0),
        JSON.stringify(Array.isArray(record.wrongWords) ? record.wrongWords : []),
      ];
      sheet.appendRow(row);
      return createJsonResponse({ ok: true, id: String(record.id) });
    }

    if (action !== 'createSheet') {
      return createJsonResponse({ ok: false, error: `지원하지 않는 action입니다: ${action}` });
    }

    // 관리자 PIN 검증
    const expectedPin = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN');
    if (!expectedPin) {
      return createJsonResponse({
        ok: false,
        error: 'Apps Script 속성에 ADMIN_PIN이 설정되지 않았습니다.',
      });
    }
    if (String(body.pin || '').trim() !== String(expectedPin).trim()) {
      return createJsonResponse({ ok: false, error: '관리자 PIN이 일치하지 않습니다.' });
    }

    const sheetName = String(body.sheetName || '').trim();
    if (!sheetName) {
      return createJsonResponse({ ok: false, error: '시트 이름(예: 20261126)을 입력해 주세요.' });
    }

    const words = Array.isArray(body.words) ? body.words : [];
    const cleanedRows = words
      .map(item => [
        String(item.word || '').trim(),
        String(item.meaning || '').trim(),
      ])
      .filter(row => row[0].length > 0);

    if (cleanedRows.length === 0) {
      return createJsonResponse({ ok: false, error: '등록할 단어가 없습니다.' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(sheetName);

    if (sheet && !body.overwrite) {
      return createJsonResponse({
        ok: false,
        code: 'SHEET_EXISTS',
        error: `'${sheetName}' 시트가 이미 존재합니다.`,
      });
    }

    if (!sheet) {
      sheet = ss.insertSheet(sheetName, 0);
    } else {
      sheet.clear();
    }

    const values = [['단어', '뜻'], ...cleanedRows];
    sheet.getRange(1, 1, values.length, 2).setValues(values);
    sheet.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);

    return createJsonResponse({
      ok: true,
      sheetName: sheetName,
      wordCount: cleanedRows.length,
    });
  } catch (err) {
    return createJsonResponse({ ok: false, error: err.message || String(err) });
  }
}
