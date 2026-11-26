import { dictionary } from '../data/dictionary';

const GAS_URL = (import.meta.env.VITE_GAS_WEBAPP_URL || '').trim();

/**
 * GAS 웹앱 설정 여부 확인
 */
export function isSheetApiConfigured() {
  return Boolean(GAS_URL);
}

/**
 * 구글 스프레드시트의 단어장 시트 목록 조회
 */
export async function fetchSheetList() {
  if (!GAS_URL) {
    throw new Error('VITE_GAS_WEBAPP_URL이 설정되지 않았습니다.');
  }
  const sep = GAS_URL.includes('?') ? '&' : '?';
  const res = await fetch(`${GAS_URL}${sep}action=list`);
  if (!res.ok) {
    throw new Error(`단어장 목록 조회 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || '단어장 목록을 불러오지 못했습니다.');
  }
  return data.sheets || [];
}

/**
 * 특정 시트의 단어·뜻 목록 조회
 */
export async function fetchSheetWords(sheetName) {
  if (!GAS_URL) {
    throw new Error('VITE_GAS_WEBAPP_URL이 설정되지 않았습니다.');
  }
  const sep = GAS_URL.includes('?') ? '&' : '?';
  const url = `${GAS_URL}${sep}action=words&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`단어장 조회 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || `'${sheetName}' 단어장을 불러오지 못했습니다.`);
  }
  return data.words || [];
}

/**
 * 신규 시트 단어장 등록 (관리자 PIN 필요)
 */
export async function createSheetWordbook({ pin, sheetName, words, overwrite = false }) {
  if (!GAS_URL) {
    throw new Error('VITE_GAS_WEBAPP_URL이 설정되지 않았습니다.');
  }
  const res = await fetch(GAS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'createSheet',
      pin,
      sheetName,
      words,
      overwrite,
    }),
  });
  if (!res.ok) {
    throw new Error(`단어장 등록 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    const err = new Error(data.error || '단어장 등록에 실패했습니다.');
    err.code = data.code;
    throw err;
  }
  return data;
}

/**
 * 구글 시트(_profile)에서 카피바라 게임 프로필 조회
 */
export async function fetchGameProfile() {
  if (!GAS_URL) return null;
  const sep = GAS_URL.includes('?') ? '&' : '?';
  const res = await fetch(`${GAS_URL}${sep}action=profile&_t=${Date.now()}`);
  if (!res.ok) {
    throw new Error(`프로필 조회 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || '프로필을 불러오지 못했습니다.');
  }
  return data.profile || null;
}

/**
 * 구글 시트(_profile)에 카피바라 게임 프로필 저장
 */
export async function saveGameProfile(profile) {
  if (!GAS_URL) return null;
  const res = await fetch(GAS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'saveProfile',
      profile,
    }),
  });
  if (!res.ok) {
    throw new Error(`프로필 저장 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || '프로필 저장에 실패했습니다.');
  }
  return data;
}

/**
 * 구글 시트(_history)에서 저장된 학습 기록 조회
 */
export async function fetchHistoryRecords() {
  if (!GAS_URL) return [];
  const sep = GAS_URL.includes('?') ? '&' : '?';
  const res = await fetch(`${GAS_URL}${sep}action=history`);
  if (!res.ok) {
    throw new Error(`학습 기록 조회 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || '학습 기록을 불러오지 못했습니다.');
  }
  return data.records || [];
}

/**
 * 학습 기록을 구글 시트(_history)에 영구 저장
 */
export async function saveHistoryRecord(record) {
  if (!GAS_URL) {
    throw new Error('VITE_GAS_WEBAPP_URL이 설정되지 않았습니다.');
  }
  const res = await fetch(GAS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'saveHistory',
      record,
    }),
  });
  if (!res.ok) {
    throw new Error(`학습 기록 저장 실패 (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || '학습 기록 저장에 실패했습니다.');
  }
  return data;
}

/**
 * 시트 단어 목록을 dictionary.js와 매핑.
 * - 시트에 기록된 뜻(meaning)이 있으면 최우선 메인 뜻으로 사용
 * - 발음·예문·예문해석은 dictionary.js에서 보완
 * - dictionary.js에 미등록된 단어 목록(missingWords)을 함께 반환
 */
export function mapWordsWithDictionary(rawWords) {
  const missingWords = [];
  const missingSeen = new Set();

  const mapped = rawWords.map((item) => {
    const word = typeof item === 'string' ? item.trim() : String(item.word || '').trim();
    const sheetMeaning = typeof item === 'object' && item !== null ? String(item.meaning || '').trim() : '';
    const lowerW = word.toLowerCase();
    const dictEntry = dictionary[lowerW];

    if (!dictEntry && word && !missingSeen.has(lowerW)) {
      missingSeen.add(lowerW);
      missingWords.push({
        word,
        meaning: sheetMeaning,
      });
    }

    return {
      word,
      pron: (typeof item === 'object' && item?.pron) || dictEntry?.pron || '[발음 미확인]',
      meaning: sheetMeaning || dictEntry?.meaning || '(새로운 단어)',
      example: (typeof item === 'object' && item?.example) || dictEntry?.example || `Let's practice the word '${word}'.`,
      exampleMeaning:
        (typeof item === 'object' && item?.exampleMeaning) ||
        dictEntry?.exampleMeaning ||
        `'${word}' 단어를 함께 연습해봐요.`,
    };
  });

  return { mapped, missingWords };
}

/**
 * 미등록 단어 목록을 dictionary.js에 바로 붙여넣을 수 있는 코드 스니펫으로 변환
 */
export function buildDictionarySnippet(missingWords) {
  return missingWords
    .map(({ word, meaning }) => {
      const safeKey = JSON.stringify(word.toLowerCase());
      const safeMeaning = JSON.stringify(meaning || '(뜻 입력)');
      const safeExample = JSON.stringify(`Let's practice the word '${word}'.`);
      const safeExMeaning = JSON.stringify(`'${word}' 단어를 함께 연습해봐요.`);
      return `  ${safeKey}: {\n    pron: "[발음 입력]",\n    meaning: ${safeMeaning},\n    example: ${safeExample},\n    exampleMeaning: ${safeExMeaning},\n  },`;
    })
    .join('\n');
}
