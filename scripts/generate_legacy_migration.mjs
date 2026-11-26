/**
 * 기존 archive/2026*.txt 단어장과 dictionary.js를 결합하여
 * Google Apps Script 일괄 이관용 코드(gas/legacy_data.gs)를 생성하는 스크립트.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dictionary } from '../src/data/dictionary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const archiveDir = path.join(rootDir, 'archive');

// 대괄호([]) 안의 쉼표를 보존하며 쉼표로 분리
function parseLineWithBrackets(line) {
  const result = [];
  let current = '';
  let inBracket = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '[') {
      inBracket = true;
      current += ch;
    } else if (ch === ']') {
      inBracket = false;
      current += ch;
    } else if (ch === ',' && !inBracket) {
      if (current.trim().length > 0) result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim().length > 0) result.push(current.trim());
  return result;
}

const txtFiles = fs
  .readdirSync(archiveDir)
  .filter((f) => /^2026.*\.txt$/i.test(f))
  .sort();

const datasets = txtFiles.map((fileName) => {
  const sheetName = fileName.replace(/\.txt$/i, '');
  const content = fs.readFileSync(path.join(archiveDir, fileName), 'utf8');
  const lines = content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const rawWords = lines[0].split(',').map((w) => w.trim()).filter(Boolean);
  let rawMeanings = [];

  if (lines.length >= 2) {
    const parsed = parseLineWithBrackets(lines[1]);
    if (parsed.length === rawWords.length) {
      rawMeanings = parsed;
    }
  }

  const words = rawWords.map((word, idx) => {
    const explicitMeaning = rawMeanings[idx] || '';
    const dictEntry = dictionary[word.toLowerCase()] || {};
    return {
      word,
      meaning: explicitMeaning || dictEntry.meaning || '',
    };
  });

  return { sheetName, words };
});

// JSON 파일 저장
const jsonOutPath = path.join(rootDir, 'gas', 'legacy_datasets.json');
fs.writeFileSync(jsonOutPath, JSON.stringify(datasets, null, 2), 'utf8');

// Apps Script에 그대로 붙여넣어 실행할 수 있는 legacy_data.gs 생성
const gsContent = `/**
 * 기존 11개 텍스트 단어장(${datasets.map((d) => d.sheetName).join(', ')}) 일괄 이관 스크립트
 * Apps Script 편집기에서 importLegacyDatasets() 함수를 선택해 1회 실행하세요.
 */
const LEGACY_DATASETS = ${JSON.stringify(datasets, null, 2)};

function importLegacyDatasets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let created = 0;
  let skipped = 0;

  // 최신 날짜 시트가 왼쪽(첫 번째)에 오도록 역순으로 처리하거나 순차 생성
  for (let i = LEGACY_DATASETS.length - 1; i >= 0; i--) {
    const dataset = LEGACY_DATASETS[i];
    if (ss.getSheetByName(dataset.sheetName)) {
      skipped++;
      continue;
    }
    const sheet = ss.insertSheet(dataset.sheetName);
    const rows = [['단어', '뜻']];
    dataset.words.forEach(item => {
      rows.push([item.word, item.meaning || '']);
    });
    sheet.getRange(1, 1, rows.length, 2).setValues(rows);
    sheet.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
    created++;
  }

  Logger.log('이관 완료: 생성 ' + created + '개, 건너뜀 ' + skipped + '개');
}
`;

const gsOutPath = path.join(rootDir, 'gas', 'legacy_data.gs');
fs.writeFileSync(gsOutPath, gsContent, 'utf8');

console.log(`Generated ${datasets.length} datasets -> ${gsOutPath}`);
datasets.forEach((d) => {
  const emptyMeanings = d.words.filter((w) => !w.meaning).length;
  console.log(`  - ${d.sheetName}: ${d.words.length} words (empty meanings: ${emptyMeanings})`);
});
