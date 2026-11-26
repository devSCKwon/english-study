/**
 * 대괄호([]) 안의 쉼표를 보존하며 쉼표로 분리하는 파서
 */
export function parseLineWithBrackets(line) {
  const result = [];
  let current = '';
  let inBracket = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '[') {
      inBracket = true;
      current += char;
    } else if (char === ']') {
      inBracket = false;
      current += char;
    } else if (char === ',' && !inBracket) {
      if (current.trim().length > 0) result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim().length > 0) result.push(current.trim());
  return result;
}

/**
 * 다양한 텍스트 단어장 포맷을 [{ word, meaning }] 배열로 파싱
 * 지원 형식:
 * 1) 2줄 형식: 1줄 영단어(쉼표 구분), 2줄 뜻(쉼표 구분, 대괄호 지원)
 * 2) 파이프(|) 또는 탭(\t) 구분: 줄마다 `단어 | 뜻` 또는 `단어\t뜻`
 * 3) 쉼표(,) 구분 단어 나열
 */
export function parseWordbookText(content) {
  const lines = content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) return [];

  // 1) 2줄 시험자료 형식 (1줄 단어 목록, 2줄 뜻 목록)
  if (lines.length === 2 && !lines[0].includes('|') && !lines[0].includes('\t')) {
    const rawWords = lines[0].split(',').map((w) => w.trim()).filter(Boolean);
    const rawMeanings = parseLineWithBrackets(lines[1]);
    if (rawWords.length > 0 && rawWords.length === rawMeanings.length) {
      return rawWords.map((word, idx) => ({
        word,
        meaning: rawMeanings[idx] || '',
      }));
    }
  }

  const processed = [];
  for (const line of lines) {
    if (line.includes('|')) {
      const parts = line.split('|').map((p) => p.trim());
      if (parts[0]) {
        processed.push({
          word: parts[0],
          meaning: parts[1] || '',
          pron: parts[2] || '',
          example: parts[3] || '',
          exampleMeaning: parts[4] || '',
        });
      }
    } else if (line.includes('\t')) {
      const parts = line.split('\t').map((p) => p.trim());
      if (parts[0]) {
        processed.push({
          word: parts[0],
          meaning: parts[1] || '',
        });
      }
    } else {
      const words = line.split(',').map((w) => w.trim()).filter(Boolean);
      words.forEach((w) => processed.push({ word: w, meaning: '' }));
    }
  }

  return processed;
}
