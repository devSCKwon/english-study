import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Coins } from 'lucide-react';
import CapybaraAvatar from './CapybaraAvatar';

export default function DailyCheckInModal({ checkInData, equipped, onClose }) {
  if (!checkInData) return null;

  const { streak, rewardCoins, multiplier, newlyUnlocked = [] } = checkInData;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-7 max-w-md w-full shadow-2xl border-2 border-amber-200 dark:border-amber-700 text-center"
        >
          <div className="flex justify-center mb-4">
            <CapybaraAvatar equipped={equipped} size={130} />
          </div>

          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 text-xs font-bold mb-2">
            <Flame size={14} className="text-orange-500" />
            {streak}일 연속 출석! {multiplier > 1 ? `(${multiplier}배 보너스!)` : ''}
          </span>

          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">
            오늘도 공부하러 왔군요! 🎉
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
            카피바라가 반갑게 인사하며 오늘의 출석 코인을 준비했어요.
          </p>

          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-4 mb-5 border border-amber-200 dark:border-amber-800 flex items-center justify-center gap-2">
            <Coins className="text-amber-500" size={28} />
            <span className="text-3xl font-black text-amber-600 dark:text-amber-400">
              +{rewardCoins} 코인
            </span>
          </div>

          {newlyUnlocked.length > 0 && (
            <div className="mb-5 p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 text-xs font-bold">
              🏆 업적 달성: {newlyUnlocked.map((a) => a.title).join(', ')}
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-lg shadow-lg transition flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            신나게 영어 시작하기!
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
