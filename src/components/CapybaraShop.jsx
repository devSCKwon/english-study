import React, { useState } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  Gift,
  Target,
  Trophy,
  Coins,
  Heart,
  Lock,
  Check,
  Sparkles,
  BookMarked,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import {
  SHOP_ITEMS,
  SLOT_LABELS,
  LUCKY_BOX_PRICE,
  DAILY_QUESTS,
  ACHIEVEMENTS,
} from '../data/gameCatalog';
import CapybaraAvatar from './CapybaraAvatar';

export default function CapybaraShop({ onBack, initialTab = 'shop' }) {
  const {
    profile,
    levelInfo,
    buyItem,
    toggleEquipItem,
    openLuckyBox,
    claimQuestReward,
    refreshProfileFromSheet,
    isRefreshingProfile,
  } = useGame();

  const [activeTab, setActiveTab] = useState(initialTab); // 'shop' | 'quests' | 'achievements' | 'guide'
  const [slotFilter, setSlotFilter] = useState('all');
  const [toast, setToast] = useState(null); // { type, text }

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3000);
  };

  const handleBuy = (item) => {
    const res = buyItem(item.id);
    if (res.ok) {
      showToast('success', `'${item.name}'을(를) 구매하고 바로 착용했어요!`);
    } else {
      showToast('error', res.message);
    }
  };

  const handleLuckyBox = () => {
    const res = openLuckyBox();
    if (!res.ok) {
      showToast('error', res.message);
      return;
    }
    if (res.isDuplicate) {
      showToast(
        'info',
        `럭키 박스: '${res.item.name}'(이미 보유 중)이 나와 ${res.refundCoins}코인을 돌려받았어요!`
      );
    } else {
      showToast('success', `🎉 럭키 박스 대성공! 새 아이템 '${res.item.name}' 획득 & 착용!`);
    }
  };

  const filteredItems =
    slotFilter === 'all' ? SHOP_ITEMS : SHOP_ITEMS.filter((i) => i.slot === slotFilter);

  const metricValues = {
    totalTests: profile.stats?.totalTests || 0,
    totalPerfects: profile.stats?.totalPerfects || 0,
    totalWordsSolved: profile.stats?.totalWordsSolved || 0,
    bestStreak: profile.bestStreak || 0,
    ownedCount: profile.ownedItems.length,
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <button
        onClick={onBack}
        className="flex items-center text-gray-500 mb-6 hover:text-gray-900 dark:hover:text-gray-200 font-semibold"
      >
        <ArrowLeft size={20} className="mr-2" /> 홈으로 돌아가기
      </button>

      {toast && (
        <div
          className={`mb-4 p-4 rounded-2xl font-bold text-sm text-center shadow-md ${
            toast.type === 'success'
              ? 'bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-900/40 dark:text-teal-200'
              : toast.type === 'info'
              ? 'bg-blue-50 text-blue-800 border border-blue-200 dark:bg-blue-900/40 dark:text-blue-200'
              : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/40 dark:text-red-200'
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 좌측: 카피바라 프리뷰 & 상태 카드 */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center h-fit">
          <CapybaraAvatar equipped={profile.equipped} size={210} />

          <div className="mt-5 w-full">
            <div className="flex items-center justify-between mb-2">
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 text-sm font-extrabold">
                Lv.{levelInfo.level} 카피바라
              </span>
              <span className="flex items-center gap-1 font-black text-amber-600 dark:text-amber-400">
                <Coins size={18} /> {profile.coins}
              </span>
            </div>

            {/* XP 바 */}
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-3 rounded-full overflow-hidden mb-1">
              <div
                className="bg-gradient-to-r from-teal-400 to-purple-500 h-full transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              경험치 {levelInfo.currentXp} / {levelInfo.requiredXp} XP
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 font-bold flex items-center justify-center gap-1">
                <Heart size={14} className="fill-rose-500 text-rose-500" />
                행복도 {profile.happiness || 80}%
              </div>
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 font-bold">
                보유 아이템 {profile.ownedItems.length}개
              </div>
            </div>

            <button
              onClick={async () => {
                const res = await refreshProfileFromSheet();
                showToast(res.ok ? 'success' : 'error', res.message);
              }}
              disabled={isRefreshingProfile}
              className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-60"
            >
              <RefreshCw size={14} className={isRefreshingProfile ? 'animate-spin' : ''} />
              {isRefreshingProfile ? '시트 불러오는 중...' : '시트에서 새로고침'}
            </button>
          </div>
        </div>

        {/* 우측: 샵 / 퀘스트 / 업적·도감 */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
            <button
              onClick={() => setActiveTab('shop')}
              className={`flex-1 py-3 font-bold text-sm sm:text-base border-b-4 flex items-center justify-center gap-1.5 transition ${
                activeTab === 'shop'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <ShoppingBag size={18} /> 샵 & 옷장
            </button>
            <button
              onClick={() => setActiveTab('quests')}
              className={`flex-1 py-3 font-bold text-sm sm:text-base border-b-4 flex items-center justify-center gap-1.5 transition ${
                activeTab === 'quests'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <Target size={18} /> 오늘의 퀘스트
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`flex-1 py-3 font-bold text-xs sm:text-base border-b-4 flex items-center justify-center gap-1.5 transition ${
                activeTab === 'achievements'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <Trophy size={17} /> 업적 & 도감
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`flex-1 py-3 font-bold text-xs sm:text-base border-b-4 flex items-center justify-center gap-1.5 transition ${
                activeTab === 'guide'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <HelpCircle size={17} /> 점수·팁
            </button>
          </div>

          {/* 탭 1: 샵 & 옷장 */}
          {activeTab === 'shop' && (
            <div>
              {/* 럭키 박스 */}
              <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-500 text-white shadow">
                    <Gift size={24} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 dark:text-white">
                      랜덤 럭키 박스!
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {LUCKY_BOX_PRICE}코인으로 레벨 제한 없이 랜덤 아이템을 뽑아보세요!
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLuckyBox}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow flex items-center gap-1.5 transition"
                >
                  <Sparkles size={16} />
                  {LUCKY_BOX_PRICE}코인 뽑기
                </button>
              </div>

              {/* 슬롯 필터 */}
              <div className="flex flex-wrap gap-2 mb-5">
                {['all', 'head', 'eyes', 'prop', 'bg'].map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSlotFilter(slot)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                      slotFilter === slot
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    {slot === 'all' ? '전체' : SLOT_LABELS[slot]}
                  </button>
                ))}
              </div>

              {/* 아이템 목록 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredItems.map((item) => {
                  const owned = profile.ownedItems.includes(item.id);
                  const equipped = profile.equipped[item.slot] === item.id;
                  const levelLocked = !owned && levelInfo.level < item.minLevel;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between transition ${
                        equipped
                          ? 'bg-teal-50/70 dark:bg-teal-900/20 border-teal-400 dark:border-teal-600'
                          : 'bg-gray-50 dark:bg-gray-700/30 border-gray-100 dark:border-gray-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                            {SLOT_LABELS[item.slot]}
                          </span>
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                              item.rarity === 'epic'
                                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                                : item.rarity === 'rare'
                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            }`}
                          >
                            {item.rarity.toUpperCase()}
                          </span>
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{item.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 mb-3">
                          {item.desc}
                        </p>
                      </div>

                      {owned ? (
                        <button
                          onClick={() => toggleEquipItem(item)}
                          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition ${
                            equipped
                              ? 'bg-teal-600 text-white'
                              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {equipped ? (
                            <>
                              <Check size={14} /> 착용 중 (해제)
                            </>
                          ) : (
                            '착용하기'
                          )}
                        </button>
                      ) : levelLocked ? (
                        <button
                          disabled
                          className="w-full py-2 rounded-xl text-xs font-bold bg-gray-200 dark:bg-gray-700 text-gray-500 flex items-center justify-center gap-1 cursor-not-allowed"
                        >
                          <Lock size={13} /> Lv.{item.minLevel} 해금 ({item.price}코인)
                        </button>
                      ) : (
                        <button
                          onClick={() => handleBuy(item)}
                          className="w-full py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center gap-1 transition"
                        >
                          <Coins size={13} /> {item.price} 코인 구매
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 탭 2: 오늘의 퀘스트 */}
          {activeTab === 'quests' && (
            <div className="space-y-4">
              {DAILY_QUESTS.map((quest) => {
                const progress = Math.min(quest.target, profile.dailyStats?.[quest.metric] || 0);
                const done = progress >= quest.target;
                const claimed = profile.claimedQuests.includes(quest.id);

                return (
                  <div
                    key={quest.id}
                    className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white">{quest.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {quest.desc}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 dark:bg-gray-600 h-2 rounded-full overflow-hidden max-w-xs">
                          <div
                            className="bg-teal-500 h-full transition-all"
                            style={{ width: `${(progress / quest.target) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
                          {progress} / {quest.target}
                        </span>
                      </div>
                    </div>

                    {claimed ? (
                      <span className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 text-xs font-bold flex items-center gap-1">
                        <Check size={14} /> 보상 완료
                      </span>
                    ) : done ? (
                      <button
                        onClick={() => {
                          claimQuestReward(quest.id);
                          showToast('success', `퀘스트 보상 +${quest.rewardCoins} 코인을 받았어요!`);
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow flex items-center gap-1"
                      >
                        <Coins size={14} /> +{quest.rewardCoins} 코인 받기
                      </button>
                    ) : (
                      <span className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-500 text-xs font-bold">
                        보상 +{quest.rewardCoins} 코인
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 탭 3: 업적 & 단어 도감 */}
          {activeTab === 'achievements' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Trophy size={18} className="text-amber-500" /> 업적 배지
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACHIEVEMENTS.map((ach) => {
                    const unlocked = profile.unlockedAchievements.includes(ach.id);
                    const val = Math.min(ach.target, metricValues[ach.metric] || 0);
                    return (
                      <div
                        key={ach.id}
                        className={`p-4 rounded-2xl border ${
                          unlocked
                            ? 'bg-amber-50/70 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700'
                            : 'bg-gray-50 dark:bg-gray-700/30 border-gray-100 dark:border-gray-700 opacity-75'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                            {unlocked ? '🏆 ' : '🔒 '}
                            {ach.title}
                          </h4>
                          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                            +{ach.rewardCoins}코인
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{ach.desc}</p>
                        <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 mt-2">
                          진행도: {val} / {ach.target}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <BookMarked size={18} className="text-teal-500" /> 내가 정복한 단어 도감 (
                  {(profile.solvedWordList || []).length}개)
                </h3>
                {(profile.solvedWordList || []).length === 0 ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    아직 테스트를 완료한 단어가 없습니다. 테스트를 풀면 도감에 단어가 모입니다!
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-44 overflow-y-auto p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700">
                    {(profile.solvedWordList || []).map((w) => (
                      <span
                        key={w}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 탭 4: 점수 기준 & 코인 획득 팁 */}
          {activeTab === 'guide' && (
            <div className="space-y-6 text-sm">
              {/* 1. 등급별 코인 & 경험치 */}
              <div>
                <h3 className="font-extrabold text-base text-gray-900 dark:text-white mb-2.5 flex items-center gap-2">
                  <Coins size={18} className="text-amber-500" /> 테스트 등급별 보상 기준
                </h3>
                <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700/60 text-gray-700 dark:text-gray-200">
                      <tr>
                        <th className="py-2.5 px-4 font-bold">등급</th>
                        <th className="py-2.5 px-4 font-bold">정답률</th>
                        <th className="py-2.5 px-4 font-bold">기본 코인</th>
                        <th className="py-2.5 px-4 font-bold">경험치(XP)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      <tr>
                        <td className="py-2.5 px-4 font-bold text-yellow-600">Perfect! 🌟</td>
                        <td className="py-2.5 px-4">100%</td>
                        <td className="py-2.5 px-4 font-bold text-amber-600">+50 코인</td>
                        <td className="py-2.5 px-4 font-bold text-purple-600">+100 XP</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-bold text-green-600">Excellent! 👏</td>
                        <td className="py-2.5 px-4">80% 이상</td>
                        <td className="py-2.5 px-4 font-bold text-amber-600">+35 코인</td>
                        <td className="py-2.5 px-4 font-bold text-purple-600">+70 XP</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-bold text-blue-600">Good Job! 👍</td>
                        <td className="py-2.5 px-4">50% 이상</td>
                        <td className="py-2.5 px-4 font-bold text-amber-600">+20 코인</td>
                        <td className="py-2.5 px-4 font-bold text-purple-600">+40 XP</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-bold text-orange-600">Keep Trying! 💪</td>
                        <td className="py-2.5 px-4">50% 미만</td>
                        <td className="py-2.5 px-4 font-bold text-amber-600">+10 코인</td>
                        <td className="py-2.5 px-4 font-bold text-purple-600">+20 XP</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  * 문제가 많을수록 10문제당 <strong>+2 코인(최대 +10)</strong>이 추가됩니다!
                </p>
              </div>

              {/* 2. 코인 빨리 모으는 꿀팁 */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                <h3 className="font-extrabold text-base text-amber-900 dark:text-amber-200 mb-2">
                  💡 코인 & 경험치 빠르게 모으는 팁!
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-amber-900/90 dark:text-amber-100 list-disc list-inside">
                  <li>
                    <strong>매일 출석하기</strong>: 하루 첫 접속 시 <strong>+30 코인</strong>! 3일
                    연속이면 <strong>2배(+60)</strong>, 7일 이상 연속이면 <strong>3배(+90)</strong>를 받아요.
                  </li>
                  <li>
                    <strong>틀린 문제 재시험(오답 복습)</strong>: 기록 보기에서 「바로 테스트」로
                    만점을 받으면 <strong>+25 보너스 코인</strong>이 추가로 지급됩니다!
                  </li>
                  <li>
                    <strong>오늘의 퀘스트 챙기기</strong>: 테스트 1회(+25), 만점 1회(+40), 오답 복습(+30)으로 매일 최대 <strong>+95 코인</strong>을 더 얻을 수 있어요.
                  </li>
                  <li>
                    <strong>레벨업 & 업적</strong>: 레벨이 오를 때마다 <strong>+20 코인</strong>, 업적을 달성하면 <strong>+30~100 코인</strong>을 받습니다.
                  </li>
                </ul>
              </div>

              {/* 3. 레벨 & 행복도 기준 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-1.5">
                    ⭐ 레벨업 기준 (XP)
                  </h4>
                  <p className="text-xs text-purple-800 dark:text-purple-300 leading-relaxed">
                    • Lv.1 → Lv.2: <strong>100 XP</strong><br />
                    • Lv.2 → Lv.3: <strong>+150 XP</strong> (누적 250)<br />
                    • Lv.3 → Lv.4: <strong>+200 XP</strong> (누적 450)<br />
                    • Lv.4 → Lv.5: <strong>+250 XP</strong> (누적 700)<br />
                    레벨이 오르면 상점의 희귀 아이템이 해금돼요!
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
                  <h4 className="font-bold text-rose-900 dark:text-rose-200 mb-1.5">
                    ❤️ 카피바라 행복도 (최대 100%)
                  </h4>
                  <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                    • 홈 화면 카피바라 클릭(쓰다듬기): <strong>+2%</strong><br />
                    • 하루 첫 출석 체크인: <strong>+5%</strong><br />
                    • 테스트 완료: <strong>+5%</strong> (80% 이상 시 <strong>+10%</strong>)
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
