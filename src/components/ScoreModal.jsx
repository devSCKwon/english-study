import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, CheckCircle, RotateCcw, CloudUpload, Check, Coins, Sparkles, ShoppingBag } from 'lucide-react';

export default function ScoreModal({
  isOpen,
  total,
  correct,
  onRetry,
  onHome,
  onOpenShop,
  onSaveToSheet,
  isSavingToSheet,
  savedToSheet,
  canSaveToSheet,
  rewardSummary,
}) {
  if (!isOpen) return null;

  const ratio = correct / total;
  let grade = '';
  let message = '';
  let color = '';

  if (ratio === 1) {
    grade = 'Perfect! 🌟';
    message = '완벽해요! 모든 단어를 다 맞혔어요!';
    color = 'text-yellow-500';
  } else if (ratio >= 0.8) {
    grade = 'Excellent! 👏';
    message = '아주 잘했어요! 거의 다 맞혔네요.';
    color = 'text-green-500';
  } else if (ratio >= 0.5) {
    grade = 'Good Job! 👍';
    message = '잘하고 있어요! 조금만 더 노력해볼까요?';
    color = 'text-blue-500';
  } else {
    grade = 'Keep Trying! 💪';
    message = '틀린 단어들을 다시 한번 복습해봐요!';
    color = 'text-orange-500';
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-7 max-w-md w-full shadow-2xl relative border-2 border-gray-100 dark:border-gray-700"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 p-4 rounded-full shadow-lg border-2 border-gray-100 dark:border-gray-700">
            <Trophy size={48} className={color} strokeWidth={1.5} />
          </div>

          <div className="text-center mt-8 mb-5">
            <h2 className={`text-4xl font-black mb-2 ${color}`}>{grade}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-base">{message}</p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5 mb-4 flex justify-between items-center text-center">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-1">총 문제</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{total}개</p>
            </div>
            <div className="h-10 w-px bg-gray-200 dark:bg-gray-600"></div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-1">맞춘 문제</p>
              <p className="text-2xl font-bold text-green-500">{correct}개</p>
            </div>
          </div>

          {/* 획득 보상 요약 */}
          {rewardSummary && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-5 text-center">
              <div className="flex items-center justify-center gap-4 font-black text-lg">
                <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <Coins size={20} /> +{rewardSummary.coinsEarned} 코인
                </span>
                <span className="text-purple-600 dark:text-purple-400">
                  +{rewardSummary.xpEarned} XP
                </span>
              </div>
              {rewardSummary.reviewBonusCoins > 0 && (
                <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mt-1">
                  오답 복습 만점 보너스 +{rewardSummary.reviewBonusCoins} 코인 포함!
                </p>
              )}
              {rewardSummary.leveledUp && (
                <p className="text-xs font-black text-purple-700 dark:text-purple-300 mt-1.5 flex items-center justify-center gap-1">
                  <Sparkles size={14} /> Lv.{rewardSummary.newLevel} 레벨업! (+{rewardSummary.levelUpBonus} 보너스 코인)
                </p>
              )}
              {rewardSummary.newlyUnlockedAchievements?.length > 0 && (
                <p className="text-xs font-bold text-amber-800 dark:text-amber-200 mt-1">
                  🏆 업적 달성: {rewardSummary.newlyUnlockedAchievements.map((a) => a.title).join(', ')}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            {canSaveToSheet && (
              <button
                onClick={onSaveToSheet}
                disabled={isSavingToSheet || savedToSheet}
                className={`w-full flex justify-center items-center py-3 rounded-xl font-bold text-sm transition-colors ${
                  savedToSheet
                    ? 'bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-900/30 dark:text-teal-300 dark:border-teal-800'
                    : 'bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white'
                }`}
              >
                {savedToSheet ? (
                  <>
                    <Check className="mr-2" size={16} /> 학습 기록이 안전하게 저장되었어요!
                  </>
                ) : (
                  <>
                    <CloudUpload className="mr-2" size={16} />
                    {isSavingToSheet ? '안전하게 저장하는 중...' : '기록 안전 저장하기'}
                  </>
                )}
              </button>
            )}
            {onOpenShop && (
              <button
                onClick={onOpenShop}
                className="w-full flex justify-center items-center py-3 rounded-xl font-bold text-sm text-amber-800 bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-200 transition-colors"
              >
                <ShoppingBag className="mr-2" size={16} /> 카피바라 꾸미러 가기
              </button>
            )}
            <button
              onClick={onRetry}
              className="w-full flex justify-center items-center py-3.5 rounded-xl font-bold text-base text-white bg-blue-500 hover:bg-blue-600 transition-colors"
            >
              <RotateCcw className="mr-2" size={18} /> 한 번 더 하기
            </button>
            <button
              onClick={onHome}
              className="w-full flex justify-center items-center py-3.5 rounded-xl font-bold text-base text-gray-700 bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
            >
              <CheckCircle className="mr-2" size={18} /> 확인
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
