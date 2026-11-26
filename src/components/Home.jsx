import React, { useState } from 'react';
import { FileSpreadsheet, PenTool, Dices, ShoppingBag, Flame, Coins, Heart, Sparkles, HelpCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { CAPYBARA_QUOTES, DAILY_QUESTS } from '../data/gameCatalog';
import CapybaraAvatar from './CapybaraAvatar';

const methods = [
  {
    id: 'sheets',
    title: '구글 시트 단어장',
    desc: '시트에 등록된 단어장으로 학습하고 새 단어장을 추가해요',
    icon: FileSpreadsheet,
    color: 'bg-teal-500',
  },
  {
    id: 'manual',
    title: '직접 입력하기',
    desc: '내가 알고 싶은 단어를 직접 타이핑해서 바로 학습해요',
    icon: PenTool,
    color: 'bg-purple-500',
  },
  {
    id: 'random',
    title: '오늘의 뽑기',
    desc: '사전 속 단어 중 랜덤 10개를 뽑아 두근두근 학습해요!',
    icon: Dices,
    color: 'bg-pink-500',
  },
];

export default function Home({ onSelectMethod, onOpenShop }) {
  const { profile, levelInfo, petCapybara, refreshProfileFromSheet, isRefreshingProfile } = useGame();
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [syncMsg, setSyncMsg] = useState('');

  const claimableCount = DAILY_QUESTS.filter(
    (q) =>
      !profile.claimedQuests.includes(q.id) &&
      (profile.dailyStats?.[q.metric] || 0) >= q.target
  ).length;

  const handlePet = () => {
    petCapybara();
    setQuoteIdx((prev) => (prev + 1) % CAPYBARA_QUOTES.length);
  };

  const currentQuote = CAPYBARA_QUOTES[quoteIdx];

  return (
    <div className="flex flex-col items-center py-4 sm:py-8">
      {/* 카피바라 캐릭터 스튜디오 카드 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mb-10 bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center gap-6"
      >
        <div className="flex flex-col items-center shrink-0">
          <CapybaraAvatar
            equipped={profile.equipped}
            size={170}
            interactive
            onClick={handlePet}
          />
          <span className="text-[11px] text-gray-400 dark:text-gray-500 mt-2">
            카피바라를 클릭해 보세요!
          </span>
        </div>

        <div className="flex-1 w-full text-center md:text-left">
          {/* 말풍선 */}
          <div className="inline-block mb-4 px-4 py-2.5 rounded-2xl bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800">
            <p className="text-sm font-bold text-teal-800 dark:text-teal-200">
              “{currentQuote.en}”
            </p>
            <p className="text-xs text-teal-600 dark:text-teal-400 mt-0.5">{currentQuote.ko}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-3">
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 text-sm font-extrabold">
              Lv.{levelInfo.level}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 text-sm font-extrabold flex items-center gap-1">
              <Coins size={15} /> {profile.coins} 코인
            </span>
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 text-sm font-bold flex items-center gap-1">
              <Flame size={15} /> {profile.streak || 1}일 연속
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300 text-sm font-bold flex items-center gap-1">
              <Heart size={14} className="fill-rose-500 text-rose-500" /> {profile.happiness || 80}%
            </span>
          </div>

          {/* XP 진행바 */}
          <div className="w-full max-w-md mx-auto md:mx-0 mb-4">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1 font-semibold">
              <span>다음 레벨까지</span>
              <span>
                {levelInfo.currentXp} / {levelInfo.requiredXp} XP
              </span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-teal-400 to-purple-500 h-full transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <button
              onClick={() => onOpenShop('shop')}
              className="relative px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md flex items-center gap-2 transition"
            >
              <ShoppingBag size={17} />
              카피바라 샵 & 꾸미기
              {claimableCount > 0 && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-xs font-black flex items-center gap-0.5">
                  <Sparkles size={11} /> {claimableCount}
                </span>
              )}
            </button>
            <button
              onClick={() => onOpenShop('guide')}
              className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800 font-bold text-sm flex items-center gap-1.5 transition"
            >
              <HelpCircle size={16} />
              점수 기준 · 코인 팁
            </button>
            <button
              onClick={async () => {
                const res = await refreshProfileFromSheet();
                setSyncMsg(res.message);
                setTimeout(() => setSyncMsg(''), 3000);
              }}
              disabled={isRefreshingProfile}
              className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold text-sm flex items-center gap-1.5 transition disabled:opacity-60"
              title="로컬 캐시를 지우고 구글 시트(_profile) 데이터를 즉시 반영합니다"
            >
              <RefreshCw size={15} className={isRefreshingProfile ? 'animate-spin' : ''} />
              {isRefreshingProfile ? '불러오는 중...' : '시트 새로고침'}
            </button>
          </div>
          {syncMsg && (
            <p className="text-xs font-bold text-teal-600 dark:text-teal-400 mt-2">{syncMsg}</p>
          )}
        </div>
      </motion.div>

      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-purple-600 mb-3 tracking-tight">
          어떻게 공부할까요?
        </h2>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
          테스트를 완료하고 코인을 모아 카피바라를 멋지게 꾸며보세요!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {methods.map((method, index) => (
          <motion.div
            key={method.id}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectMethod(method.id)}
            className="cursor-pointer bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-500 transition-colors group flex flex-col items-center text-center"
          >
            <div
              className={`${method.color} text-white p-4 rounded-2xl mb-5 shadow-lg group-hover:shadow-xl transition-shadow`}
            >
              <method.icon size={36} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {method.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">{method.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
