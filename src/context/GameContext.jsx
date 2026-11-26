import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  SHOP_ITEMS,
  LUCKY_BOX_PRICE,
  DAILY_QUESTS,
  ACHIEVEMENTS,
  calculateTestReward,
  getLevelInfo,
} from '../data/gameCatalog';
import {
  isSheetApiConfigured,
  fetchGameProfile,
  saveGameProfile,
} from '../services/sheetApi';

const PROFILE_STORAGE_KEY = 'es_game_profile';

function getTodayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createDefaultProfile() {
  return {
    coins: 0,
    xp: 0,
    happiness: 80,
    ownedItems: ['bg_meadow'],
    equipped: {
      head: null,
      eyes: null,
      prop: null,
      bg: 'bg_meadow',
    },
    lastCheckInDate: null,
    streak: 0,
    bestStreak: 0,
    dailyDate: getTodayKey(),
    dailyStats: {
      dailyTests: 0,
      dailyPerfects: 0,
      dailyReviews: 0,
    },
    claimedQuests: [],
    stats: {
      totalTests: 0,
      totalPerfects: 0,
      totalWordsSolved: 0,
    },
    unlockedAchievements: [],
    solvedWordList: [],
    updatedAt: 0,
  };
}

function normalizeProfile(raw) {
  const base = createDefaultProfile();
  if (!raw || typeof raw !== 'object') return base;
  const today = getTodayKey();
  const isSameDay = raw.dailyDate === today;

  return {
    ...base,
    ...raw,
    ownedItems: Array.from(new Set(['bg_meadow', ...(raw.ownedItems || [])])),
    equipped: {
      ...base.equipped,
      ...(raw.equipped || {}),
    },
    dailyDate: today,
    dailyStats: isSameDay
      ? { ...base.dailyStats, ...(raw.dailyStats || {}) }
      : { ...base.dailyStats },
    claimedQuests: isSameDay ? raw.claimedQuests || [] : [],
    stats: { ...base.stats, ...(raw.stats || {}) },
    unlockedAchievements: raw.unlockedAchievements || [],
    solvedWordList: raw.solvedWordList || [],
  };
}

function checkNewAchievements(profile) {
  const newlyUnlocked = [];
  let bonusCoins = 0;

  const metricValues = {
    totalTests: profile.stats.totalTests,
    totalPerfects: profile.stats.totalPerfects,
    totalWordsSolved: profile.stats.totalWordsSolved,
    bestStreak: profile.bestStreak,
    ownedCount: profile.ownedItems.length,
  };

  for (const ach of ACHIEVEMENTS) {
    if (profile.unlockedAchievements.includes(ach.id)) continue;
    if ((metricValues[ach.metric] || 0) >= ach.target) {
      newlyUnlocked.push(ach);
      bonusCoins += ach.rewardCoins;
    }
  }

  return { newlyUnlocked, bonusCoins };
}

const GameContext = createContext();

export function GameProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      return normalizeProfile(saved ? JSON.parse(saved) : null);
    } catch {
      return createDefaultProfile();
    }
  });
  const [checkInModal, setCheckInModal] = useState(null); // { streak, rewardCoins, multiplier }
  const [isRefreshingProfile, setIsRefreshingProfile] = useState(false);
  const syncedRef = useRef(false);

  const persistProfile = useCallback((nextProfile) => {
    const stamped = { ...nextProfile, updatedAt: Date.now() };
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(stamped));
    } catch {
      // 저장 공간 예외 무시
    }
    if (isSheetApiConfigured()) {
      saveGameProfile(stamped).catch((err) => {
        console.error('Failed to sync profile to sheet:', err);
      });
    }
    return stamped;
  }, []);

  // 하루 첫 접속 출석 체크인 처리
  const runDailyCheckIn = useCallback(
    (currentProfile) => {
      const today = getTodayKey();
      if (currentProfile.lastCheckInDate === today) return currentProfile;

      const yesterday = getTodayKey(-1);
      const nextStreak =
        currentProfile.lastCheckInDate === yesterday ? currentProfile.streak + 1 : 1;
      const nextBestStreak = Math.max(currentProfile.bestStreak || 0, nextStreak);

      let multiplier = 1;
      if (nextStreak >= 7) multiplier = 3;
      else if (nextStreak >= 3) multiplier = 2;

      const rewardCoins = 30 * multiplier;

      let updated = {
        ...currentProfile,
        coins: currentProfile.coins + rewardCoins,
        lastCheckInDate: today,
        streak: nextStreak,
        bestStreak: nextBestStreak,
        happiness: Math.min(100, (currentProfile.happiness || 80) + 5),
      };

      const { newlyUnlocked, bonusCoins } = checkNewAchievements(updated);
      if (newlyUnlocked.length > 0) {
        updated = {
          ...updated,
          coins: updated.coins + bonusCoins,
          unlockedAchievements: [
            ...updated.unlockedAchievements,
            ...newlyUnlocked.map((a) => a.id),
          ],
        };
      }

      const saved = persistProfile(updated);
      setCheckInModal({
        streak: nextStreak,
        rewardCoins,
        multiplier,
        newlyUnlocked,
      });
      return saved;
    },
    [persistProfile]
  );

  // 초기 마운트 시 원격 시트(_profile) 동기화 후 출석 체크
  useEffect(() => {
    if (syncedRef.current) return;
    syncedRef.current = true;

    const init = async () => {
      let baseProfile = profile;
      if (isSheetApiConfigured()) {
        try {
          const remote = await fetchGameProfile();
          if (remote && (remote.updatedAt || 0) > (baseProfile.updatedAt || 0)) {
            baseProfile = normalizeProfile(remote);
          }
        } catch {
          // 네트워크 오류 시 로컬 프로필 사용
        }
      }
      const checked = runDailyCheckIn(baseProfile);
      setProfile(checked);
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 테스트 완료 시 보상 지급 및 상태 갱신
  const recordTestCompletion = useCallback(
    ({ total, ratio, words = [], isReview = false }) => {
      const reward = calculateTestReward({ total, ratio, isReview });
      let resultSummary = null;

      setProfile((prev) => {
        const beforeLevel = getLevelInfo(prev.xp).level;
        const nextXp = prev.xp + reward.xp;
        const afterLevelInfo = getLevelInfo(nextXp);
        const leveledUp = afterLevelInfo.level > beforeLevel;
        const levelUpBonus = leveledUp ? 20 : 0;

        const nextSolvedSet = new Set(prev.solvedWordList || []);
        words.forEach((w) => {
          const wordStr = typeof w === 'string' ? w : w?.word;
          if (wordStr) nextSolvedSet.add(wordStr.toLowerCase());
        });

        let updated = normalizeProfile({
          ...prev,
          coins: prev.coins + reward.coins + levelUpBonus,
          xp: nextXp,
          happiness: Math.min(100, (prev.happiness || 80) + (ratio >= 0.8 ? 10 : 5)),
          dailyStats: {
            dailyTests: (prev.dailyStats?.dailyTests || 0) + 1,
            dailyPerfects: (prev.dailyStats?.dailyPerfects || 0) + (ratio === 1 ? 1 : 0),
            dailyReviews: (prev.dailyStats?.dailyReviews || 0) + (isReview ? 1 : 0),
          },
          stats: {
            totalTests: (prev.stats?.totalTests || 0) + 1,
            totalPerfects: (prev.stats?.totalPerfects || 0) + (ratio === 1 ? 1 : 0),
            totalWordsSolved: (prev.stats?.totalWordsSolved || 0) + (total || 0),
          },
          solvedWordList: Array.from(nextSolvedSet),
        });

        const { newlyUnlocked, bonusCoins } = checkNewAchievements(updated);
        if (newlyUnlocked.length > 0) {
          updated = {
            ...updated,
            coins: updated.coins + bonusCoins,
            unlockedAchievements: [
              ...updated.unlockedAchievements,
              ...newlyUnlocked.map((a) => a.id),
            ],
          };
        }

        resultSummary = {
          tierLabel: reward.tierLabel,
          coinsEarned: reward.coins + levelUpBonus + bonusCoins,
          baseCoins: reward.coins,
          reviewBonusCoins: reward.reviewBonusCoins,
          xpEarned: reward.xp,
          leveledUp,
          newLevel: afterLevelInfo.level,
          levelUpBonus,
          newlyUnlockedAchievements: newlyUnlocked,
        };

        return persistProfile(updated);
      });

      return resultSummary;
    },
    [persistProfile]
  );

  // 아이템 구매
  const buyItem = useCallback(
    (itemId) => {
      const item = SHOP_ITEMS.find((i) => i.id === itemId);
      if (!item) return { ok: false, message: '아이템을 찾을 수 없습니다.' };

      const levelInfo = getLevelInfo(profile.xp);
      if (profile.ownedItems.includes(itemId)) {
        return { ok: false, message: '이미 보유한 아이템입니다.' };
      }
      if (levelInfo.level < item.minLevel) {
        return { ok: false, message: `레벨 ${item.minLevel}부터 구매할 수 있습니다.` };
      }
      if (profile.coins < item.price) {
        return { ok: false, message: '코인이 부족합니다.' };
      }

      setProfile((prev) => {
        let updated = {
          ...prev,
          coins: prev.coins - item.price,
          ownedItems: [...prev.ownedItems, item.id],
          equipped: {
            ...prev.equipped,
            [item.slot]: item.id,
          },
        };
        const { newlyUnlocked, bonusCoins } = checkNewAchievements(updated);
        if (newlyUnlocked.length > 0) {
          updated = {
            ...updated,
            coins: updated.coins + bonusCoins,
            unlockedAchievements: [
              ...updated.unlockedAchievements,
              ...newlyUnlocked.map((a) => a.id),
            ],
          };
        }
        return persistProfile(updated);
      });

      return { ok: true, item };
    },
    [profile, persistProfile]
  );

  // 아이템 착용/해제
  const toggleEquipItem = useCallback(
    (item) => {
      if (!profile.ownedItems.includes(item.id)) return;
      setProfile((prev) => {
        const isCurrentlyEquipped = prev.equipped[item.slot] === item.id;
        // 배경은 해제 대신 기본 초원으로 복귀
        const nextValue = isCurrentlyEquipped
          ? item.slot === 'bg'
            ? 'bg_meadow'
            : null
          : item.id;
        const updated = {
          ...prev,
          equipped: {
            ...prev.equipped,
            [item.slot]: nextValue,
          },
        };
        return persistProfile(updated);
      });
    },
    [profile.ownedItems, persistProfile]
  );

  // 랜덤 럭키 박스 뽑기
  const openLuckyBox = useCallback(() => {
    if (profile.coins < LUCKY_BOX_PRICE) {
      return { ok: false, message: `코인이 부족합니다. (${LUCKY_BOX_PRICE}코인 필요)` };
    }

    const pool = SHOP_ITEMS.filter((i) => i.price > 0);
    const unowned = pool.filter((i) => !profile.ownedItems.includes(i.id));
    // 미보유 아이템 우선 확률(80%), 모두 보유 시 랜덤 중복 환급
    const targetPool = unowned.length > 0 && Math.random() < 0.8 ? unowned : pool;
    const picked = targetPool[Math.floor(Math.random() * targetPool.length)];
    const isDuplicate = profile.ownedItems.includes(picked.id);
    const refundCoins = isDuplicate ? Math.round(LUCKY_BOX_PRICE * 0.5) : 0;

    setProfile((prev) => {
      let updated = {
        ...prev,
        coins: prev.coins - LUCKY_BOX_PRICE + refundCoins,
        ownedItems: isDuplicate ? prev.ownedItems : [...prev.ownedItems, picked.id],
        equipped: isDuplicate
          ? prev.equipped
          : { ...prev.equipped, [picked.slot]: picked.id },
      };
      const { newlyUnlocked, bonusCoins } = checkNewAchievements(updated);
      if (newlyUnlocked.length > 0) {
        updated = {
          ...updated,
          coins: updated.coins + bonusCoins,
          unlockedAchievements: [
            ...updated.unlockedAchievements,
            ...newlyUnlocked.map((a) => a.id),
          ],
        };
      }
      return persistProfile(updated);
    });

    return { ok: true, item: picked, isDuplicate, refundCoins };
  }, [profile, persistProfile]);

  // 일일 퀘스트 보상 수령
  const claimQuestReward = useCallback(
    (questId) => {
      const quest = DAILY_QUESTS.find((q) => q.id === questId);
      if (!quest) return;
      if (profile.claimedQuests.includes(questId)) return;
      const progress = profile.dailyStats?.[quest.metric] || 0;
      if (progress < quest.target) return;

      setProfile((prev) => {
        const updated = {
          ...prev,
          coins: prev.coins + quest.rewardCoins,
          claimedQuests: [...prev.claimedQuests, questId],
        };
        return persistProfile(updated);
      });
    },
    [profile, persistProfile]
  );

  // 카피바라 쓰다듬기 (행복도 소폭 상승)
  const petCapybara = useCallback(() => {
    setProfile((prev) => {
      const updated = {
        ...prev,
        happiness: Math.min(100, (prev.happiness || 80) + 2),
      };
      return persistProfile(updated);
    });
  }, [persistProfile]);

  // 로컬 캐시를 지우고 구글 시트(_profile)에서 강제로 최신 프로필 불러오기
  const refreshProfileFromSheet = useCallback(async () => {
    if (!isSheetApiConfigured()) {
      return { ok: false, message: '구글 시트 연동이 설정되지 않았습니다.' };
    }
    setIsRefreshingProfile(true);
    try {
      try {
        localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {
        // 스토리지 접근 예외 무시
      }
      const remote = await fetchGameProfile();
      const nextProfile = normalizeProfile(remote);
      try {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
      } catch {
        // 저장 공간 예외 무시
      }
      setProfile(nextProfile);
      return {
        ok: true,
        message: remote
          ? '구글 시트에서 최신 카피바라 데이터를 불러왔어요!'
          : '시트에 저장된 프로필이 없어 초기 상태로 설정했어요.',
      };
    } catch (err) {
      return {
        ok: false,
        message: err.message || '시트에서 데이터를 불러오지 못했습니다.',
      };
    } finally {
      setIsRefreshingProfile(false);
    }
  }, []);

  const levelInfo = getLevelInfo(profile.xp);

  return (
    <GameContext.Provider
      value={{
        profile,
        levelInfo,
        checkInModal,
        closeCheckInModal: () => setCheckInModal(null),
        recordTestCompletion,
        buyItem,
        toggleEquipItem,
        openLuckyBox,
        claimQuestReward,
        petCapybara,
        refreshProfileFromSheet,
        isRefreshingProfile,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useGame = () => useContext(GameContext);
