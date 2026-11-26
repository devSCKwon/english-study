/**
 * Google Sheets(GAS 웹앱)에 등록된 전체 단어장을 조회하여
 * src/data/dictionary.js에 누락된 단어를 탐지·리포트하는 CLI 스크립트.
 *
 * 사용법:
 *   npm run sync-dict
 *   또는 node scripts/sync_dict.mjs <GAS_WEBAPP_URL>
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dictionary } from '../src/data/dictionary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// .env 파일에서 VITE_GAS_WEBAPP_URL 로드
function loadEnvUrl() {
  if (process.env.VITE_GAS_WEBAPP_URL) return process.env.VITE_GAS_WEBAPP_URL.trim();
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return '';
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*VITE_GAS_WEBAPP_URL\s*=\s*(.+)\s*$/);
    if (match) {
      return match[1].replace(/^["']|["']$/g, '').trim();
    }
  }
  return '';
}

async function main() {
  const argUrl = process.argv[2];
  const gasUrl = argUrl || loadEnvUrl();

  if (!gasUrl) {
    console.error('❌ VITE_GAS_WEBAPP_URL이 설정되지 않았습니다.');
    console.error('   .env 파일에 VITE_GAS_WEBAPP_URL=... 을 추가하거나 인자로 전달하세요.');
    process.exit(1);
  }

  const endpoint = `${gasUrl}${gasUrl.includes('?') ? '&' : '?'}action=all`;
  console.log(`🔍 시트 데이터 조회 중: ${endpoint}`);

  const res = await fetch(endpoint);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  const payload = await res.json();
  if (!payload.ok) {
    throw new Error(payload.error || 'GAS 응답 오류');
  }

  const missingMap = new Map(); // lowerWord -> { word, meanings: Set, sheets: Set }

  for (const sheet of payload.sheets || []) {
    for (const item of sheet.words || []) {
      const word = String(item.word || '').trim();
      if (!word) continue;
      const lower = word.toLowerCase();
      if (!dictionary[lower]) {
        if (!missingMap.has(lower)) {
          missingMap.set(lower, {
            word,
            meanings: new Set(),
            sheets: new Set(),
          });
        }
        const entry = missingMap.get(lower);
        if (item.meaning) entry.meanings.add(item.meaning);
        entry.sheets.add(sheet.name);
      }
    }
  }

  if (missingMap.size === 0) {
    console.log('✅ 모든 시트의 단어가 src/data/dictionary.js에 등록되어 있습니다!');
    return;
  }

  console.log(`\n⚠️ dictionary.js 미등록 단어 ${missingMap.size}개 발견:\n`);

  const templateObj = {};
  for (const [lower, info] of missingMap.entries()) {
    const meaningStr = Array.from(info.meanings).join(', ') || '(뜻 입력 필요)';
    const sheetList = Array.from(info.sheets).join(', ');
    console.log(`  - ${info.word}  |  시트 뜻: ${meaningStr}  |  출처: [${sheetList}]`);
    templateObj[lower] = {
      pron: '[발음 입력 필요]',
      meaning: meaningStr,
      example: `Let's practice the word '${info.word}'.`,
      exampleMeaning: `'${info.word}' 단어를 함께 연습해봐요.`,
    };
  }

  const outPath = path.join(rootDir, 'scripts', 'missing_words.json');
  fs.writeFileSync(outPath, JSON.stringify(templateObj, null, 2), 'utf8');
  console.log(`\n📝 스캐폴딩 템플릿 저장 완료: ${outPath}`);
  console.log('   위 항목에 발음·예문·해석을 보완하여 src/data/dictionary.js에 추가하세요.');
}

main().catch((err) => {
  console.error('❌ 동기화 확인 실패:', err.message);
  process.exit(1);
});
