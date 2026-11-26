import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  Award,
  CloudUpload,
  Check,
  RefreshCw,
  BookOpen,
  ClipboardCheck,
  Calendar,
  Info,
} from 'lucide-react';
import { motion } from 'framer-motion';

function getDateKey(isoStr) {
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '날짜 미상';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function HistoryLog({
  history,
  onBack,
  onReview,
  canSaveToSheet = false,
  onSaveToSheet,
  onSyncSheet,
  isSyncing = false,
}) {
  const [savingId, setSavingId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  // 날짜별 그룹 목록 (최신 날짜순)
  const dateGroups = useMemo(() => {
    const counts = new Map();
    history.forEach((rec) => {
      const key = getDateKey(rec.date);
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([dateKey, count]) => ({ dateKey, count }))
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  }, [history]);

  // 기본값: 가장 최근 날짜 선택
  const [selectedDate, setSelectedDate] = useState(() =>
    dateGroups.length > 0 ? dateGroups[0].dateKey : 'ALL'
  );

  // 기록이 새로 동기화되었을 때 선택된 날짜가 없으면 가장 최근 날짜로 자동 설정
  useEffect(() => {
    if (dateGroups.length > 0 && selectedDate !== 'ALL') {
      const exists = dateGroups.some((g) => g.dateKey === selectedDate);
      if (!exists) {
        setSelectedDate(dateGroups[0].dateKey);
      }
    } else if (dateGroups.length > 0 && !selectedDate) {
      setSelectedDate(dateGroups[0].dateKey);
    }
  }, [dateGroups, selectedDate]);

  const filteredHistory = useMemo(() => {
    if (selectedDate === 'ALL') return history;
    return history.filter((rec) => getDateKey(rec.date) === selectedDate);
  }, [history, selectedDate]);

  // 체크박스로 선택된 회차들의 틀린 단어 중복 제거 병합
  const combinedWrongWords = useMemo(() => {
    const seen = new Set();
    const merged = [];
    history.forEach((rec) => {
      if (!selectedIds.includes(rec.id)) return;
      (rec.wrongWords || []).forEach((w) => {
        const key = String(w.word || '').toLowerCase();
        if (key && !seen.has(key)) {
          seen.add(key);
          merged.push(w);
        }
      });
    });
    return merged;
  }, [history, selectedIds]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveOne = async (record) => {
    if (!onSaveToSheet) return;
    setSavingId(record.id);
    try {
      await onSaveToSheet(record);
    } catch (err) {
      alert(err.message || '기록을 저장하지 못했어요. 잠시 후 다시 눌러보세요!');
    } finally {
      setSavingId(null);
    }
  };

  const getGradeStr = (ratio) => {
    if (ratio === 1) return { label: 'Perfect! 🌟', color: 'text-yellow-600 bg-yellow-100' };
    if (ratio >= 0.8) return { label: 'Excellent! 👏', color: 'text-green-600 bg-green-100' };
    if (ratio >= 0.5) return { label: 'Good Job! 👍', color: 'text-blue-600 bg-blue-100' };
    return { label: 'Keep Trying! 💪', color: 'text-orange-600 bg-orange-100' };
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <button
        onClick={onBack}
        className="flex items-center text-gray-500 mb-6 hover:text-gray-900 dark:hover:text-gray-200"
      >
        <ArrowLeft size={20} className="mr-2" /> 나가기
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-700 max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Award className="mr-3 text-purple-500" size={30} /> 내 학습 기록
          </h2>

          {canSaveToSheet && (
            <button
              onClick={onSyncSheet}
              disabled={isSyncing}
              className="text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1.5"
            >
              <RefreshCw size={15} className={isSyncing ? 'animate-spin' : ''} />
              기록 새로고침
            </button>
          )}
        </div>

        {/* 기록 저장 안내 팁 */}
        {canSaveToSheet && (() => {
          const unsavedCount = history.filter((rec) => !rec.savedToSheet).length;
          return (
            <div className="mb-5 p-3.5 rounded-2xl bg-teal-50/80 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800/60 flex items-start gap-2.5 text-xs sm:text-sm text-teal-800 dark:text-teal-200">
              <Info size={18} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <p>
                  <strong>기록 저장 팁:</strong> 시험을 마치면 기록이 자동으로 안전하게 보관돼요! 저장된 기록은{' '}
                  <strong>다른 태블릿이나 핸드폰에서도 이어서 보고, 틀린 문제만 모아서 다시 풀 수 있어요.</strong>{' '}
                  <span className="text-teal-700/80 dark:text-teal-300/80">
                    (카피바라 점수와 코인은 항상 자동으로 저장되니 걱정 마세요!)
                  </span>
                </p>
                {unsavedCount > 0 && (
                  <p className="mt-1 font-bold text-amber-700 dark:text-amber-300">
                    아직 안전 저장되지 않은 기록이 {unsavedCount}개 있어요. 오른쪽 &apos;다시 저장&apos; 버튼을 눌러 보관해 주세요!
                  </p>
                )}
              </div>
            </div>
          );
        })()}

        {/* 날짜별 필터 */}
        {dateGroups.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700">
            <Calendar size={16} className="text-gray-500 dark:text-gray-400 ml-1" />
            <select
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedIds([]);
              }}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-1.5 text-sm font-bold text-gray-800 dark:text-gray-100 outline-none focus:border-purple-500"
            >
              {dateGroups.map((g) => (
                <option key={g.dateKey} value={g.dateKey}>
                  {g.dateKey} ({g.count}회)
                </option>
              ))}
              <option value="ALL">전체 날짜 ({history.length}회)</option>
            </select>

            {selectedIds.length > 0 && combinedWrongWords.length > 0 && (
              <button
                onClick={() =>
                  onReview(combinedWrongWords, {
                    sourceName: `${selectedDate === 'ALL' ? '선택' : selectedDate} 모음 복습`,
                    initialTestMode: true,
                    methodContext: 'review',
                  })
                }
                className="ml-auto text-xs sm:text-sm font-bold bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl transition shadow-sm flex items-center gap-1.5"
              >
                <ClipboardCheck size={16} />
                선택한 오답 모아서 바로 테스트 ({combinedWrongWords.length}개)
              </button>
            )}
          </div>
        )}

        {filteredHistory.length === 0 ? (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400">
            <p>아직 학습 기록이 없습니다.</p>
            <p className="text-sm mt-2">
              테스트 모드로 학습을 마치면 이곳에 점수와 틀린 단어가 차곡차곡 모여요!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((record, idx) => {
              const grade = getGradeStr(record.ratio);
              const date = new Date(record.date);
              const dateStr = date.toLocaleDateString('ko-KR', {
                month: 'long',
                day: 'numeric',
              });
              const timeStr = date.toLocaleTimeString('ko-KR', {
                hour: '2-digit',
                minute: '2-digit',
              });
              const wrongCount = record.wrongWords ? record.wrongWords.length : 0;
              const isChecked = selectedIds.includes(record.id);

              return (
                <div
                  key={record.id || idx}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-2xl border transition ${
                    isChecked
                      ? 'bg-purple-50/70 dark:bg-purple-900/20 border-purple-300 dark:border-purple-700'
                      : 'bg-gray-50 dark:bg-gray-700/30 border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {wrongCount > 0 && (
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleSelect(record.id)}
                        className="mt-1.5 w-4 h-4 accent-purple-600 cursor-pointer"
                        title="오답 모아 테스트에 포함"
                      />
                    )}
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center mb-1">
                        <Clock size={14} className="mr-1" /> {dateStr} {timeStr}
                        {record.sourceName && (
                          <span className="ml-2 px-2 py-0.5 rounded-md bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300 text-xs font-bold">
                            {record.sourceName}
                          </span>
                        )}
                      </span>
                      <span className="text-lg font-bold text-gray-800 dark:text-gray-200">
                        {record.correct} / {record.total} 정답
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        학습 방식: {record.methodLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-2 mt-3 sm:mt-0 w-full sm:w-auto">
                    <div className="flex items-center gap-2">
                      <div className={`px-3 py-1 rounded-lg font-bold text-xs ${grade.color}`}>
                        {grade.label}
                      </div>

                      {canSaveToSheet &&
                        (record.savedToSheet ? (
                          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1 px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-900/30">
                            <Check size={13} /> 안전 저장됨
                          </span>
                        ) : (
                          <button
                            onClick={() => handleSaveOne(record)}
                            disabled={savingId === record.id}
                            className="text-xs font-bold bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white px-2.5 py-1 rounded-lg flex items-center gap-1 transition"
                          >
                            <CloudUpload size={13} />
                            {savingId === record.id ? '저장 중...' : '다시 저장'}
                          </button>
                        ))}
                    </div>

                    {wrongCount > 0 && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() =>
                            onReview(record.wrongWords, {
                              sourceName: record.sourceName
                                ? `${record.sourceName} 오답`
                                : '오답 복습',
                              initialTestMode: false,
                              methodContext: 'review',
                            })
                          }
                          className="text-xs font-bold bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-900/40 dark:text-purple-300 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                        >
                          <BookOpen size={13} />
                          틀린 문제 학습 ({wrongCount}개)
                        </button>
                        <button
                          onClick={() =>
                            onReview(record.wrongWords, {
                              sourceName: record.sourceName
                                ? `${record.sourceName} 오답`
                                : '오답 재시험',
                              initialTestMode: true,
                              methodContext: 'review',
                            })
                          }
                          className="text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 px-3 py-1.5 rounded-lg transition shadow-sm flex items-center gap-1"
                        >
                          <ClipboardCheck size={13} />
                          바로 테스트 ({wrongCount}개)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
