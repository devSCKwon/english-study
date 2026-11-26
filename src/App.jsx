import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import MethodManual from './components/MethodManual';
import MethodRandom from './components/MethodRandom';
import MethodSheetWordbook from './components/MethodSheetWordbook';
import StudyArea from './components/StudyArea';
import HistoryLog from './components/HistoryLog';
import CapybaraShop from './components/CapybaraShop';
import DailyCheckInModal from './components/DailyCheckInModal';
import { GameProvider, useGame } from './context/GameContext';
import {
  isSheetApiConfigured,
  fetchHistoryRecords,
  saveHistoryRecord,
} from './services/sheetApi';

const HISTORY_STORAGE_KEY = 'es_study_history';

function normalizeRecord(rec, idx) {
  return {
    ...rec,
    id: rec.id || `${rec.date || 'legacy'}_${idx}`,
    sourceName: rec.sourceName || '',
    wrongWords: Array.isArray(rec.wrongWords) ? rec.wrongWords : [],
    savedToSheet: Boolean(rec.savedToSheet),
  };
}

function mergeHistoryRecords(localList, remoteList) {
  const byId = new Map();
  localList.forEach((item, idx) => {
    const norm = normalizeRecord(item, idx);
    byId.set(norm.id, norm);
  });
  remoteList.forEach((item, idx) => {
    const norm = normalizeRecord({ ...item, savedToSheet: true }, idx);
    byId.set(norm.id, norm);
  });
  return Array.from(byId.values()).sort((a, b) =>
    String(b.date || '').localeCompare(String(a.date || ''))
  );
}

function AppContent() {
  const { profile, checkInModal, closeCheckInModal, recordTestCompletion } = useGame();

  const [currentView, setCurrentView] = useState('home');
  const [shopInitialTab, setShopInitialTab] = useState('shop');
  const [studyData, setStudyData] = useState(null);
  const [studyMeta, setStudyMeta] = useState({ sourceName: '', initialTestMode: false });
  const [methodContext, setMethodContext] = useState('');
  const [isSyncingHistory, setIsSyncingHistory] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.map(normalizeRecord) : [];
    } catch {
      return [];
    }
  });

  const configured = isSheetApiConfigured();

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // 저장 공간 초과 등 예외 무시
    }
  }, [history]);

  const syncHistoryFromSheet = useCallback(async () => {
    if (!configured) return;
    setIsSyncingHistory(true);
    try {
      const remoteRecords = await fetchHistoryRecords();
      setHistory((prev) => mergeHistoryRecords(prev, remoteRecords));
    } catch (err) {
      console.error('Failed to sync history from sheet:', err);
    } finally {
      setIsSyncingHistory(false);
    }
  }, [configured]);

  useEffect(() => {
    syncHistoryFromSheet();
  }, [syncHistoryFromSheet]);

  const handleSelectMethod = (methodId) => {
    setCurrentView(methodId);
    setMethodContext(methodId);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setStudyData(null);
  };

  const handleOpenShop = (tab = 'shop') => {
    setShopInitialTab(typeof tab === 'string' ? tab : 'shop');
    setCurrentView('shop');
  };

  const handleStudyReady = (data, options = {}) => {
    setStudyData(data);
    setStudyMeta({
      sourceName: options.sourceName || '',
      initialTestMode: Boolean(options.initialTestMode),
    });
    if (options.methodContext) {
      setMethodContext(options.methodContext);
    }
    setCurrentView('study');
  };

  const handleSaveRecordToSheet = useCallback(async (record) => {
    await saveHistoryRecord(record);
    setHistory((prev) =>
      prev.map((item) => (item.id === record.id ? { ...item, savedToSheet: true } : item))
    );
  }, []);

  const handleSaveRecord = (record, wordsData = []) => {
    const methodLabels = {
      sheets: '선생님/아빠 단어장',
      manual: '직접 단어 입력',
      random: '오늘의 뽑기',
      review: '오답 복습',
    };

    const newRecord = {
      ...record,
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      sourceName: studyMeta.sourceName || '',
      methodLabel: methodLabels[methodContext] || '오답 복습',
      savedToSheet: false,
    };

    setHistory((prev) => [newRecord, ...prev]);

    const reward = recordTestCompletion({
      total: record.total,
      ratio: record.ratio,
      words: wordsData,
      isReview: methodContext === 'review',
    });

    // 온라인 저장이 연결되어 있으면 테스트 완료 시 학습 기록도 자동으로 안전 저장
    let autoSavePromise = null;
    if (configured) {
      autoSavePromise = handleSaveRecordToSheet(newRecord)
        .then(() => true)
        .catch((err) => {
          console.error('Failed to auto-save history record:', err);
          return false;
        });
    }

    return { record: newRecord, reward, autoSavePromise };
  };

  const openHistory = () => {
    setCurrentView('history');
    syncHistoryFromSheet();
  };

  return (
    <Layout onHome={handleBackToHome} onOpenShop={handleOpenShop}>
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

      {currentView === 'home' && (
        <Home onSelectMethod={handleSelectMethod} onOpenShop={handleOpenShop} />
      )}
      {currentView === 'shop' && (
        <CapybaraShop initialTab={shopInitialTab} onBack={handleBackToHome} />
      )}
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
          onOpenShop={handleOpenShop}
          onSaveRecord={handleSaveRecord}
          initialTestMode={studyMeta.initialTestMode}
          canSaveToSheet={configured}
          onSaveToSheet={handleSaveRecordToSheet}
        />
      )}

      {currentView === 'history' && (
        <HistoryLog
          history={history}
          onBack={handleBackToHome}
          onReview={handleStudyReady}
          canSaveToSheet={configured}
          onSaveToSheet={handleSaveRecordToSheet}
          onSyncSheet={syncHistoryFromSheet}
          isSyncing={isSyncingHistory}
        />
      )}

      <DailyCheckInModal
        checkInData={checkInModal}
        equipped={profile.equipped}
        onClose={closeCheckInModal}
      />
    </Layout>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;
