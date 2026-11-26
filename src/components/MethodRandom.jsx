import React, { useState } from 'react';
import { ArrowLeft, Dices, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { dictionary } from '../data/dictionary';

const DRAW_COUNT = 10;

export default function MethodRandom({ onBack, onComplete }) {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleDraw = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const keys = Object.keys(dictionary);
      // Fisher-Yates 셔플 후 상위 DRAW_COUNT개 추출
      const shuffled = [...keys];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      const picked = shuffled.slice(0, Math.min(DRAW_COUNT, shuffled.length)).map((key) => ({
        word: key,
        ...dictionary[key],
      }));
      setIsSpinning(false);
      onComplete(picked, { sourceName: '오늘의 뽑기' });
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <button
        onClick={onBack}
        className="flex items-center text-gray-500 mb-6 hover:text-gray-900 dark:hover:text-gray-200"
      >
        <ArrowLeft size={20} className="mr-2" /> 뒤로 가기
      </button>
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">오늘의 뽑기!</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-10">
          사전에 등록된 단어 중 랜덤으로 {DRAW_COUNT}개를 뽑아볼까요?
        </p>

        <div className="relative w-64 h-64 mx-auto mb-10 flex items-center justify-center">
          <AnimatePresence>
            {isSpinning && (
              <motion.div
                key="spinner"
                className="absolute inset-0 border-8 border-pink-200 border-t-pink-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
            )}
          </AnimatePresence>
          <div className="bg-pink-100 dark:bg-pink-900/50 p-10 rounded-full relative z-10 transition-transform hover:scale-105">
            <Dices size={80} className={`text-pink-500 ${isSpinning ? 'animate-bounce' : ''}`} />
          </div>
        </div>

        <button
          onClick={handleDraw}
          disabled={isSpinning}
          className="bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300 text-white font-extrabold py-4 px-10 rounded-full text-2xl shadow-lg transition-colors flex items-center mx-auto"
        >
          <Sparkles className="mr-3" />
          {isSpinning ? '뽑는 중...' : '단어 뽑기!'}
        </button>
      </div>
    </motion.div>
  );
}
