import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import MethodManual from './components/MethodManual';
import MethodRandom from './components/MethodRandom';
import MethodSheetWordbook from './components/MethodSheetWordbook';
import StudyArea from './components/StudyArea';
import HistoryLog from './components/HistoryLog';

const HISTORY_STORAGE_KEY = 'es_study_history';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [studyData, setStudyData] = useState(null);
  const [methodContext, setMethodContext] = useState('');
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // 저장 공간 초과 등 예외 무시
    }
  }, [history]);

  const handleSelectMethod = (methodId) => {
    setCurrentView(methodId);
    setMethodContext(methodId);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setStudyData(null);
  };

  const handleStudyReady = (data) => {
    setStudyData(data);
    setCurrentView('study');
  };

  const handleSaveRecord = (record) => {
    const methodLabels = {
      sheets: '구글 시트 단어장',
      manual: '직접 단어 입력',
      random: '오늘의 뽑기',
    };

    setHistory((prev) => [
      {
        ...record,
        methodLabel: methodLabels[methodContext] || '복습 학습',
      },
      ...prev,
    ]);
  };

  const openHistory = () => setCurrentView('history');

  return (
    <Layout onHome={handleBackToHome}>
      <div className="flex justify-end mb-4">
        {currentView === 'home' && (
          <button
            onClick={openHistory}
            className="text-sm font-bold bg-purple-100 text-purple-700 px-4 py-2 rounded-full hover:bg-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:hover:bg-purple-800 transition"
          >
            기록 보기 ({history.length})
          </button>
        )}
      </div>

      {currentView === 'home' && <Home onSelectMethod={handleSelectMethod} />}
      {currentView === 'sheets' && (
        <MethodSheetWordbook onBack={handleBackToHome} onComplete={handleStudyReady} />
      )}
      {currentView === 'manual' && (
        <MethodManual onBack={handleBackToHome} onComplete={handleStudyReady} />
      )}
      {currentView === 'random' && (
        <MethodRandom onBack={handleBackToHome} onComplete={handleStudyReady} />
      )}

      {currentView === 'study' && (
        <StudyArea
          data={studyData}
          onHome={handleBackToHome}
          onSaveRecord={handleSaveRecord}
        />
      )}

      {currentView === 'history' && (
        <HistoryLog history={history} onBack={handleBackToHome} onReview={handleStudyReady} />
      )}
    </Layout>
  );
}

export default App;
