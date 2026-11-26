/**
 * 카피바라 캐릭터 꾸미기 상점, 레벨, 퀘스트, 업적, 보상 카탈로그
 */

export const SLOT_LABELS = {
  head: '머리',
  eyes: '안경',
  prop: '소품·옷',
  bg: '배경',
};

export const SHOP_ITEMS = [
  // 머리 (head)
  {
    id: 'head_tangerine',
    slot: 'head',
    name: '유자 귤',
    desc: '카피바라의 시그니처! 머리 위 상큼한 귤',
    price: 50,
    minLevel: 1,
    rarity: 'common',
  },
  {
    id: 'head_cap',
    slot: 'head',
    name: '야구모자',
    desc: '스포티하고 활기찬 파란 야구모자',
    price: 80,
    minLevel: 1,
    rarity: 'common',
  },
  {
    id: 'head_strawhat',
    slot: 'head',
    name: '밀짚모자',
    desc: '햇살 좋은 날 나들이용 밀짚모자',
    price: 120,
    minLevel: 2,
    rarity: 'rare',
  },
  {
    id: 'head_gradcap',
    slot: 'head',
    name: '학사모',
    desc: '영어 박사 카피바라의 자랑!',
    price: 180,
    minLevel: 3,
    rarity: 'rare',
  },
  {
    id: 'head_crown',
    slot: 'head',
    name: '황금 왕관',
    desc: '최고의 영어 왕에게만 허락된 왕관',
    price: 300,
    minLevel: 5,
    rarity: 'epic',
  },

  // 안경 (eyes)
  {
    id: 'eyes_round',
    slot: 'eyes',
    name: '동그란 안경',
    desc: '똑똑해 보이는 귀여운 동글이 안경',
    price: 60,
    minLevel: 1,
    rarity: 'common',
  },
  {
    id: 'eyes_sunglasses',
    slot: 'eyes',
    name: '선글라스',
    desc: '쿨하고 멋진 힙합 카피바라!',
    price: 110,
    minLevel: 2,
    rarity: 'rare',
  },
  {
    id: 'eyes_star',
    slot: 'eyes',
    name: '별 안경',
    desc: '반짝반짝 스타가 되는 별 모양 안경',
    price: 170,
    minLevel: 3,
    rarity: 'rare',
  },
  {
    id: 'eyes_monocle',
    slot: 'eyes',
    name: '황금 모노클',
    desc: '신사 카피바라의 품격 있는 외알 안경',
    price: 250,
    minLevel: 4,
    rarity: 'epic',
  },

  // 소품·옷 (prop)
  {
    id: 'prop_ribbon',
    slot: 'prop',
    name: '빨간 리본',
    desc: '귀엽고 산뜻한 빨간 나비넥타이 리본',
    price: 50,
    minLevel: 1,
    rarity: 'common',
  },
  {
    id: 'prop_scarf',
    slot: 'prop',
    name: '체크 스카프',
    desc: '포근하고 따뜻한 겨울 체크 목도리',
    price: 100,
    minLevel: 2,
    rarity: 'common',
  },
  {
    id: 'prop_wand',
    slot: 'prop',
    name: '별 마법봉',
    desc: '단어가 술술 외워지는 마법의 지팡이',
    price: 190,
    minLevel: 3,
    rarity: 'rare',
  },
  {
    id: 'prop_guitar',
    slot: 'prop',
    name: '어쿠스틱 기타',
    desc: '노래하며 영어 공부하는 뮤지션 소품',
    price: 260,
    minLevel: 4,
    rarity: 'epic',
  },

  // 배경 (bg)
  {
    id: 'bg_meadow',
    slot: 'bg',
    name: '푸른 초원',
    desc: '기본 제공되는 평화로운 풀밭 배경',
    price: 0,
    minLevel: 1,
    rarity: 'common',
  },
  {
    id: 'bg_onsen',
    slot: 'bg',
    name: '유자 온천',
    desc: '따끈따끈 김이 모락모락 나는 유자 온천',
    price: 120,
    minLevel: 2,
    rarity: 'rare',
  },
  {
    id: 'bg_beach',
    slot: 'bg',
    name: '야자수 해변',
    desc: '시원한 파도와 야자수가 있는 여름 바다',
    price: 180,
    minLevel: 3,
    rarity: 'rare',
  },
  {
    id: 'bg_space',
    slot: 'bg',
    name: '은하수 우주',
    desc: '반짝이는 별과 행성이 떠 있는 환상 우주',
    price: 280,
    minLevel: 5,
    rarity: 'epic',
  },
];

export const LUCKY_BOX_PRICE = 60;

export const DAILY_QUESTS = [
  {
    id: 'quest_test_1',
    title: '오늘의 테스트 1회 완료',
    desc: '어떤 단어장이든 테스트 모드를 1번 끝까지 풀어보세요.',
    target: 1,
    rewardCoins: 25,
    metric: 'dailyTests',
  },
  {
    id: 'quest_perfect_1',
    title: 'Perfect(만점) 1회 달성',
    desc: '테스트에서 100% 만점을 받아보세요!',
    target: 1,
    rewardCoins: 40,
    metric: 'dailyPerfects',
  },
  {
    id: 'quest_review_1',
    title: '오답 복습 테스트 완료',
    desc: '기록 보기에서 틀린 문제 바로 테스트를 1회 완료해보세요.',
    target: 1,
    rewardCoins: 30,
    metric: 'dailyReviews',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ach_first_test',
    title: '첫 발걸음',
    desc: '테스트를 처음으로 완료했어요!',
    target: 1,
    metric: 'totalTests',
    rewardCoins: 30,
  },
  {
    id: 'ach_test_10',
    title: '성실한 학습자',
    desc: '테스트를 누적 10회 완료했어요!',
    target: 10,
    metric: 'totalTests',
    rewardCoins: 80,
  },
  {
    id: 'ach_perfect_3',
    title: '만점 수집가',
    desc: 'Perfect! 등급을 누적 3회 달성했어요!',
    target: 3,
    metric: 'totalPerfects',
    rewardCoins: 70,
  },
  {
    id: 'ach_words_100',
    title: '단어 박사 100',
    desc: '누적 100개 이상의 문제를 풀었어요!',
    target: 100,
    metric: 'totalWordsSolved',
    rewardCoins: 100,
  },
  {
    id: 'ach_streak_3',
    title: '작심삼일 돌파!',
    desc: '3일 연속 출석에 성공했어요!',
    target: 3,
    metric: 'bestStreak',
    rewardCoins: 60,
  },
  {
    id: 'ach_collector_5',
    title: '패션 카피바라',
    desc: '아이템을 5개 이상 모았어요!',
    target: 5,
    metric: 'ownedCount',
    rewardCoins: 70,
  },
];

export const CAPYBARA_QUOTES = [
  { en: "You're doing great! Keep going!", ko: '정말 잘하고 있어! 계속 힘내자!' },
  { en: 'Let’s learn new English words today!', ko: '오늘도 새로운 영단어를 배워볼까?' },
  { en: 'Practice makes perfect!', ko: '연습이 완벽을 만든대! 파이팅!' },
  { en: 'Reviewing wrong words makes you stronger!', ko: '틀린 단어를 다시 보면 실력이 쑥쑥!' },
  { en: 'I love warm yuzu baths and English!', ko: '따뜻한 유자 온천이랑 영어 공부가 최고야!' },
];

/**
 * 등급별 보상 계산
 */
export function calculateTestReward({ ratio, total, isReview = false }) {
  let tierLabel = 'Keep Trying! 💪';
  let coins = 10;
  let xp = 20;

  if (ratio === 1) {
    tierLabel = 'Perfect! 🌟';
    coins = 50;
    xp = 100;
  } else if (ratio >= 0.8) {
    tierLabel = 'Excellent! 👏';
    coins = 35;
    xp = 70;
  } else if (ratio >= 0.5) {
    tierLabel = 'Good Job! 👍';
    coins = 20;
    xp = 40;
  }

  // 오답 복습 재시험 만점 보너스
  const reviewBonusCoins = isReview && ratio === 1 ? 25 : 0;
  // 문제 수 소폭 비례 보너스 (최대 +10)
  const sizeBonus = Math.min(10, Math.floor((total || 0) / 10) * 2);

  return {
    tierLabel,
    coins: coins + reviewBonusCoins + sizeBonus,
    reviewBonusCoins,
    xp,
  };
}

/**
 * 누적 XP 기반 레벨 계산 (1레벨 -> 2레벨: 100XP, 이후 +50XP씩 증가)
 */
export function getLevelInfo(totalXp = 0) {
  let level = 1;
  let remaining = Math.max(0, totalXp);
  let required = 100;

  while (remaining >= required) {
    remaining -= required;
    level += 1;
    required = 100 + (level - 1) * 50;
  }

  return {
    level,
    currentXp: remaining,
    requiredXp: required,
    progressPercent: Math.min(100, Math.round((remaining / required) * 100)),
  };
}
