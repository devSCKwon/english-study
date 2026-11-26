import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  RefreshCw,
  Play,
  PlusCircle,
  AlertTriangle,
  Copy,
  Check,
  FileSpreadsheet,
  UploadCloud,
  Trash2,
  Lock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { dictionary } from '../data/dictionary';
import {
  isSheetApiConfigured,
  fetchSheetList,
  fetchSheetWords,
  createSheetWordbook,
  mapWordsWithDictionary,
  buildDictionarySnippet,
} from '../services/sheetApi';
import { parseWordbookText } from '../utils/wordParser';

function getTodaySheetName() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

export default function MethodSheetWordbook({ onBack, onComplete }) {
  const [activeTab, setActiveTab] = useState('sheets'); // 'sheets' | 'register' | 'local'
  const [sheets, setSheets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 선택된 시트의 미등록 단어 알림 상태
  const [pendingStudy, setPendingStudy] = useState(null); // { sheetName, mapped, missingWords }
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // 새 시트 등록 상태
  const [newSheetName, setNewSheetName] = useState(getTodaySheetName);
  const [adminPin, setAdminPin] = useState('');
  const [rawInputText, setRawInputText] = useState('');
  const [parsedRows, setParsedRows] = useState([]);
  const [registerStatus, setRegisterStatus] = useState(null); // { type: 'success'|'error', message, missingWords? }
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 로컬 파일 임시 학습 상태
  const [localDatasets, setLocalDatasets] = useState([]);
  const [selectedLocalId, setSelectedLocalId] = useState('');

  const configured = isSheetApiConfigured();

  const loadSheets = useCallback(async () => {
    if (!configured) return;
    setIsLoading(true);
    setErrorMsg('');
    try {
      const list = await fetchSheetList();
      setSheets(list);
    } catch (err) {
      setErrorMsg(err.message || '단어장 목록을 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [configured]);

  useEffect(() => {
    loadSheets();
  }, [loadSheets]);

  useEffect(() => {
    const saved = localStorage.getItem('es_user_datasets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLocalDatasets(parsed);
        if (parsed.length > 0) setSelectedLocalId(parsed[0].id.toString());
      } catch {
        // 손상된 로컬 데이터 무시
      }
    }
  }, []);

  // 시트 단어장 선택 및 학습 시작
  const handleSelectSheet = async (sheetName) => {
    setIsLoading(true);
    setErrorMsg('');
    setPendingStudy(null);
    try {
      const rawWords = await fetchSheetWords(sheetName);
      if (rawWords.length === 0) {
        setErrorMsg(`'${sheetName}' 단어장에 등록된 단어가 없습니다.`);
        return;
      }
      const { mapped, missingWords } = mapWordsWithDictionary(rawWords);
      if (missingWords.length > 0) {
        // 미등록 단어가 있으면 dictionary.js 갱신 알림을 먼저 표시
        setPendingStudy({ sheetName, mapped, missingWords });
      } else {
        onComplete(mapped, { sourceName: sheetName });
      }
    } catch (err) {
      setErrorMsg(err.message || '단어장을 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 스니펫 복사
  const handleCopySnippet = async (missingWords) => {
    const snippet = buildDictionarySnippet(missingWords);
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      alert('클립보드 복사에 실패했습니다. 콘솔이나 스크립트를 이용해 주세요.');
    }
  };

  // 입력 텍스트 파싱 미리보기 갱신
  const handleParsePreview = (text) => {
    setRawInputText(text);
    const rows = parseWordbookText(text);
    setParsedRows(rows.map((r) => ({ word: r.word, meaning: r.meaning || '' })));
  };

  const handleLoadTxtToRegister = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target.result;
      handleParsePreview(content);
      const baseName = file.name.replace(/\.txt$/i, '');
      if (baseName) setNewSheetName(baseName);
    };
    reader.readAsText(file);
  };

  const handleUpdateRow = (idx, field, value) => {
    setParsedRows((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row)));
  };

  const handleRemoveRow = (idx) => {
    setParsedRows((prev) => prev.filter((_, i) => i !== idx));
  };

  // 새 시트를 구글 스프레드시트에 등록
  const handleRegisterSheet = async (e) => {
    e.preventDefault();
    if (!newSheetName.trim()) {
      setRegisterStatus({ type: 'error', message: '단어장 이름(예: 20261126)을 입력해 주세요.' });
      return;
    }
    if (!adminPin.trim()) {
      setRegisterStatus({ type: 'error', message: '선생님/부모님 비밀번호(PIN)를 입력해 주세요.' });
      return;
    }
    const validRows = parsedRows.filter((r) => r.word.trim().length > 0);
    if (validRows.length === 0) {
      setRegisterStatus({ type: 'error', message: '등록할 단어를 1개 이상 입력해 주세요.' });
      return;
    }

    setIsSubmitting(true);
    setRegisterStatus(null);
    try {
      let overwrite = false;
      try {
        await createSheetWordbook({
          pin: adminPin.trim(),
          sheetName: newSheetName.trim(),
          words: validRows,
          overwrite: false,
        });
      } catch (err) {
        if (err.code === 'SHEET_EXISTS') {
          const confirmed = window.confirm(
            `'${newSheetName.trim()}' 단어장이 이미 있어요. 기존 단어장을 덮어쓸까요?`
          );
          if (!confirmed) {
            setIsSubmitting(false);
            return;
          }
          overwrite = true;
          await createSheetWordbook({
            pin: adminPin.trim(),
            sheetName: newSheetName.trim(),
            words: validRows,
            overwrite,
          });
        } else {
          throw err;
        }
      }

      const { missingWords } = mapWordsWithDictionary(validRows);
      setRegisterStatus({
        type: 'success',
        message: `'${newSheetName.trim()}' 단어장에 ${validRows.length}개 단어가 등록되었어요!`,
        missingWords,
      });
      await loadSheets();
    } catch (err) {
      setRegisterStatus({
        type: 'error',
        message: err.message || '단어장 등록 중 오류가 발생했습니다.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // 로컬 파일 임시 업로드 처리
  const handleLocalFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target.result;
      const parsed = parseWordbookText(content);
      if (parsed.length === 0) {
        alert('단어 파일에 유효한 단어가 없습니다.');
        return;
      }
      const newDataset = {
        id: Date.now(),
        name: file.name,
        content,
        words: parsed,
        date: new Date().toLocaleDateString(),
      };
      const updated = [newDataset, ...localDatasets];
      setLocalDatasets(updated);
      localStorage.setItem('es_user_datasets', JSON.stringify(updated));
      setSelectedLocalId(newDataset.id.toString());
    };
    reader.readAsText(file);
  };

  const handleStartLocal = () => {
    const dataset = localDatasets.find((d) => d.id.toString() === selectedLocalId);
    if (!dataset) return;
    const parsed = dataset.content ? parseWordbookText(dataset.content) : dataset.words || [];
    const { mapped, missingWords } = mapWordsWithDictionary(parsed);
    if (missingWords.length > 0) {
      setPendingStudy({ sheetName: dataset.name, mapped, missingWords });
      setActiveTab('sheets');
    } else {
      onComplete(mapped, { sourceName: dataset.name });
    }
  };

  const handleDeleteLocal = (id) => {
    const updated = localDatasets.filter((d) => d.id.toString() !== id.toString());
    setLocalDatasets(updated);
    localStorage.setItem('es_user_datasets', JSON.stringify(updated));
    setSelectedLocalId(updated.length > 0 ? updated[0].id.toString() : '');
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <button
        onClick={onBack}
        className="flex items-center text-gray-500 mb-6 hover:text-gray-900 dark:hover:text-gray-200 font-semibold transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" /> 뒤로 가기
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">
            선생님/아빠 단어장
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            미리 준비된 단어장을 골라 공부하거나, 새 단어장을 만들 수 있어요.
          </p>
        </div>

        {/* 탭 네비게이션 */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8 max-w-2xl mx-auto">
          <button
            onClick={() => setActiveTab('sheets')}
            className={`flex-1 py-3 px-2 text-center font-bold text-sm sm:text-base border-b-4 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'sheets'
                ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <FileSpreadsheet size={18} className="shrink-0" />
            단어장 목록
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-3 px-2 text-center font-bold text-sm sm:text-base border-b-4 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'register'
                ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <PlusCircle size={18} className="shrink-0" />
            새 단어장 만들기
          </button>
          <button
            onClick={() => setActiveTab('local')}
            className={`flex-1 py-3 px-2 text-center font-bold text-sm sm:text-base border-b-4 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'local'
                ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <UploadCloud size={18} className="shrink-0" />
            파일로 공부
          </button>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* dictionary.js 미등록 단어 알림 배너 */}
          {pendingStudy && (
            <div className="mb-6 p-5 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={22} />
                <div className="flex-1">
                  <h3 className="font-bold text-amber-900 dark:text-amber-200">
                    dictionary.js 갱신 알림 ({pendingStudy.sheetName})
                  </h3>
                  <p className="text-sm text-amber-800 dark:text-amber-300 mt-1">
                    사전(<code>src/data/dictionary.js</code>)에 등록되지 않은 단어{' '}
                    <strong>{pendingStudy.missingWords.length}개</strong>가 발견되었습니다. 발음
                    기호와 예문을 추가하려면 아래 코드를 복사하거나 로컬에서{' '}
                    <code>npm run sync-dict</code>를 실행하세요.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pendingStudy.missingWords.map((m) => (
                      <span
                        key={m.word}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200"
                      >
                        {m.word}
                        {m.meaning ? ` (${m.meaning})` : ''}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <button
                      onClick={() => handleCopySnippet(pendingStudy.missingWords)}
                      className="text-sm font-bold px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 hover:bg-amber-100 transition flex items-center gap-1.5"
                    >
                      {copiedSnippet ? <Check size={16} /> : <Copy size={16} />}
                      {copiedSnippet ? '복사됨!' : 'dictionary.js 코드 복사'}
                    </button>
                    <button
                      onClick={() => onComplete(pendingStudy.mapped, { sourceName: pendingStudy.sheetName })}
                      className="text-sm font-bold px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition flex items-center gap-1.5"
                    >
                      <Play fill="currentColor" size={14} />
                      알림 확인 후 바로 학습 시작
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 탭 1: 구글 시트 단어장 목록 */}
          {activeTab === 'sheets' && (
            <div>
              {!configured ? (
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-gray-700/40 border border-slate-200 dark:border-gray-600 text-center">
                  <p className="font-bold text-gray-800 dark:text-gray-100 mb-2">
                    Google Apps Script 웹앱 URL이 아직 설정되지 않았습니다.
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    프로젝트 루트의 <code>.env</code> 파일에 <code>VITE_GAS_WEBAPP_URL</code>을
                    입력하거나 GitHub Repository Variables에 등록해 주세요.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      총 {sheets.length}개의 단어장
                    </span>
                    <button
                      onClick={loadSheets}
                      disabled={isLoading}
                      className="text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1.5"
                    >
                      <RefreshCw size={15} className={isLoading ? 'animate-spin' : ''} />
                      목록 새로고침
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="mb-4 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm font-medium">
                      {errorMsg}
                    </div>
                  )}

                  {isLoading && sheets.length === 0 ? (
                    <div className="py-12 text-center text-gray-400">단어장 목록을 불러오는 중...</div>
                  ) : sheets.length === 0 ? (
                    <div className="py-12 text-center text-gray-400">
                      등록된 단어장이 없습니다.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sheets.map((sheet) => (
                        <div
                          key={sheet.name}
                          className="bg-slate-50 dark:bg-gray-700/40 border border-slate-100 dark:border-gray-700 rounded-2xl p-5 hover:shadow-md hover:border-teal-200 dark:hover:border-teal-800 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 border border-teal-100 dark:border-teal-900/50">
                                {sheet.wordCount} 단어
                              </span>
                              <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                                우리 단어장
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3">
                              {sheet.name}
                            </h3>
                          </div>
                          <button
                            onClick={() => handleSelectSheet(sheet.name)}
                            disabled={isLoading}
                            className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-bold py-2.5 px-4 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                          >
                            <Play fill="currentColor" size={14} />
                            학습 시작하기
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* 탭 2: 새 시트 단어장 등록 */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSheet} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    단어장 이름 (예: 20261126)
                  </label>
                  <input
                    type="text"
                    value={newSheetName}
                    onChange={(e) => setNewSheetName(e.target.value)}
                    placeholder="20261126"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-1">
                    <Lock size={14} /> 선생님/부모님 비밀번호 (PIN)
                  </label>
                  <input
                    type="password"
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    placeholder="비밀번호 입력"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    단어 및 뜻 입력 (쉼표, 파이프 `|`, 또는 2줄 시험자료 형식 지원)
                  </label>
                  <label className="cursor-pointer text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline">
                    .txt 파일에서 불러오기
                    <input
                      type="file"
                      accept=".txt"
                      className="hidden"
                      onChange={handleLoadTxtToRegister}
                    />
                  </label>
                </div>
                <textarea
                  rows={5}
                  value={rawInputText}
                  onChange={(e) => handleParsePreview(e.target.value)}
                  placeholder={'예시 1: apple | 사과\nbanana | 바나나\n\n예시 2 (2줄 형식):\napple, sheep\n사과, [양, 양떼]'}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white outline-none focus:border-teal-500 text-sm font-mono"
                />
              </div>

              {parsedRows.length > 0 && (
                <div className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-700/60 px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-200 flex justify-between">
                    <span>미리보기 ({parsedRows.length}단어)</span>
                    <span className="text-xs font-normal text-gray-500 dark:text-gray-400">
                      뜻을 비워두면 dictionary.js 뜻이 자동 사용됩니다
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                    {parsedRows.map((row, idx) => {
                      const inDict = Boolean(dictionary[row.word.trim().toLowerCase()]);
                      return (
                        <div key={idx} className="flex items-center gap-2 px-3 py-2 text-sm">
                          <input
                            type="text"
                            value={row.word}
                            onChange={(e) => handleUpdateRow(idx, 'word', e.target.value)}
                            className="w-1/3 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                            placeholder="영단어"
                          />
                          <input
                            type="text"
                            value={row.meaning}
                            onChange={(e) => handleUpdateRow(idx, 'meaning', e.target.value)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                            placeholder="뜻 (선택)"
                          />
                          <span
                            className={`text-xs px-2 py-1 rounded-full shrink-0 font-medium ${
                              inDict
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                            }`}
                          >
                            {inDict ? '사전 있음' : '미등록'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveRow(idx)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            title="행 삭제"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {registerStatus && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    registerStatus.type === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <p>{registerStatus.message}</p>
                  {registerStatus.missingWords && registerStatus.missingWords.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-800">
                      <p className="font-bold text-amber-700 dark:text-amber-300 mb-2">
                        ⚠️ dictionary.js 미등록 단어 {registerStatus.missingWords.length}개가 있어
                        딕셔너리 갱신이 필요합니다.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(registerStatus.missingWords)}
                        className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-amber-300 text-amber-800 dark:text-amber-200 inline-flex items-center gap-1"
                      >
                        <Copy size={13} /> dictionary.js 코드 복사
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !configured}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-teal-600/20"
              >
                <PlusCircle size={18} />
                {isSubmitting ? '단어장을 등록하는 중...' : '새 단어장 등록하기'}
              </button>
            </form>
          )}

          {/* 탭 3: 로컬 파일 임시 학습 */}
          {activeTab === 'local' && (
            <div className="flex flex-col gap-6 max-w-xl mx-auto">
              <div className="border-2 border-dashed border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-900/10 rounded-2xl p-8 text-center">
                <UploadCloud size={44} className="mx-auto text-teal-500 mb-3" />
                <label className="cursor-pointer">
                  <span className="bg-teal-600 text-white px-6 py-3 rounded-full font-bold hover:bg-teal-700 transition-colors shadow-md inline-block">
                    로컬 단어 파일 열기 (.txt)
                  </span>
                  <input
                    type="file"
                    accept=".txt"
                    className="hidden"
                    onChange={handleLocalFileUpload}
                  />
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                  단어장을 따로 등록하지 않고, 이 컴퓨터에서 바로 공부할 때 사용해요.
                </p>
              </div>

              {localDatasets.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-600">
                  <div className="flex gap-3">
                    <select
                      className="flex-1 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-500 font-medium"
                      value={selectedLocalId}
                      onChange={(e) => setSelectedLocalId(e.target.value)}
                    >
                      {localDatasets.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.words?.length || 0}단어) - {d.date}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleDeleteLocal(selectedLocalId)}
                      className="bg-red-100 text-red-600 hover:bg-red-200 px-4 rounded-xl flex items-center justify-center dark:bg-red-900/30 dark:text-red-400"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <button
                    onClick={handleStartLocal}
                    className="w-full mt-5 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Play fill="currentColor" size={18} /> 선택한 파일로 학습 시작
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
