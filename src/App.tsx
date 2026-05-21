import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS } from './questions';
import { DimensionScores, StudentInfo, Question } from './types';
import { ReportView } from './components/ReportView';
import {
  ClipboardCheck,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  Sparkles,
  ClipboardList,
  CheckCircle2,
  Trash2,
  BookOpen,
  Info
} from 'lucide-react';

const QUESTIONS_PER_PAGE = 6;
const TOTAL_PAGES = Math.ceil(QUESTIONS.length / QUESTIONS_PER_PAGE); // 10 pages for 60 questions

export default function App() {
  // Application State
  const [step, setStep] = useState<'welcome' | 'quiz' | 'report'>('welcome');
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({ name: '', studentId: '' });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizPage, setQuizPage] = useState(0); // 0-indexed page (0 to 9)
  const [validationErrors, setValidationErrors] = useState<number[]>([]); // Q-IDs that are not answered on current page
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>(() => {
    // Return statically scrambled order on first mount
    return [...QUESTIONS].sort(() => Math.random() - 0.5);
  });

  // Start Quiz
  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('quiz');
    setQuizPage(0);
    setValidationErrors([]);
  };

  // Skip / Auto-fill (Great for teachers previewing or developer checking without manually clicking 60 times!)
  const handleInstantDemo = () => {
    const minStudent = {
      name: '王小明',
      studentId: '20261109405'
    };
    setStudentInfo(minStudent);

    // Populate with realistic random scores (mostly around 3, with some variations)
    const demoAnswers: Record<number, number> = {};
    for (let i = 1; i <= 60; i++) {
      // Keep it natural, normal distribution
      const rand = Math.random();
      if (rand < 0.15) demoAnswers[i] = 1;      // extremely disagree
      else if (rand < 0.35) demoAnswers[i] = 2; // disagree
      else if (rand < 0.65) demoAnswers[i] = 3; // neutral
      else if (rand < 0.85) demoAnswers[i] = 4; // agree
      else demoAnswers[i] = 5;                  // strongly agree
    }
    setAnswers(demoAnswers);
    setStep('report');
  };

  // Option selection
  const handleSelectOption = (questionId: number, score: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: score
    }));
    // Remove from validation error if answered
    setValidationErrors((prev) => prev.filter((id) => id !== questionId));
  };

  // Calculate Dimension Scores (1.0 to 5.0)
  const getCalculatedScores = (): DimensionScores => {
    const sum: Record<'E' | 'A' | 'C' | 'N' | 'O', number> = {
      E: 0,
      A: 0,
      C: 0,
      N: 0,
      O: 0
    };

    QUESTIONS.forEach((q) => {
      const rawVal = answers[q.id] || 3; // Fallback to neutral 3 if missing
      const trueVal = q.isReverse ? (6 - rawVal) : rawVal;
      sum[q.dimension] += trueVal;
    });

    return {
      E: sum.E / 12,
      A: sum.A / 12,
      C: sum.C / 12,
      N: sum.N / 12,
      O: sum.O / 12
    };
  };

  // Page Questions
  const getCurrentPageQuestions = (): Question[] => {
    const startIndex = quizPage * QUESTIONS_PER_PAGE;
    return shuffledQuestions.slice(startIndex, startIndex + QUESTIONS_PER_PAGE);
  };

  // Check if all questions on CURRENT PAGE are answered
  const validateCurrentPage = (): boolean => {
    const pageQuestions = getCurrentPageQuestions();
    const unanswered = pageQuestions
      .filter((q) => answers[q.id] === undefined)
      .map((q) => q.id);

    if (unanswered.length > 0) {
      setValidationErrors(unanswered);
      return false;
    }
    setValidationErrors([]);
    return true;
  };

  // Next Page Handler
  const handleNextPage = () => {
    if (!validateCurrentPage()) return;

    if (quizPage < TOTAL_PAGES - 1) {
      setQuizPage((prev) => prev + 1);
      // Smooth scroll to top of page card
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Completed last page, push to report state!
      setStep('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Prev Page Handler
  const handlePrevPage = () => {
    if (quizPage > 0) {
      setQuizPage((prev) => prev - 1);
      setValidationErrors([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Clear Form / Re-init
  const handleRestart = () => {
    setAnswers({});
    setStudentInfo({ name: '', studentId: '' });
    setQuizPage(0);
    setValidationErrors([]);
    setShuffledQuestions([...QUESTIONS].sort(() => Math.random() - 0.5));
    setStep('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate general completion progress
  const completedCount = shuffledQuestions.filter((q) => answers[q.id] !== undefined).length;
  const progressPercent = Math.round((completedCount / shuffledQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans selection:bg-indigo-100 pb-16 font-sans">
      
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-indigo-50/30 via-slate-50/10 to-transparent pointer-events-none -z-10" />

      {/* Primary header bar */}
      <header className="bg-white/80 border-b border-slate-100/80 sticky top-0 z-30 backdrop-blur-md px-6 py-4 flex items-center justify-between print:hidden">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white rounded-xl p-2 shadow-sm shadow-indigo-200">
              <ClipboardCheck size={20} className="stroke-2" />
            </div>
            <div>
              <h2 className="font-sans font-black text-slate-900 text-sm tracking-tight sm:text-base leading-none">
                大五人格专业测评
              </h2>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider">IPIP-NEO-60 Scale</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {step === 'quiz' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] sm:text-xs text-gray-400 font-mono hidden sm:inline">做题进度</span>
                <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                  {completedCount}/60 题 ({progressPercent}%)
                </span>
              </div>
            )}
            
            {step === 'welcome' && (
              <button 
                onClick={handleInstantDemo}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100/80 transition-colors px-3 py-1.5 rounded-lg border border-indigo-100/40 cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles size={12} />
                教师/演示快速测试
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main app body */}
      <main className="max-w-4xl mx-auto px-4 mt-6 sm:mt-10">
        <AnimatePresence mode="wait">
          
          {/* WELCOME SCREEN */}
          {step === 'welcome' && (
            <motion.div
              key="welcome-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-6 max-w-2xl mx-auto"
            >
              {/* Introduction Card */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-6">
                <div className="text-center space-y-3">
                  <div className="inline-flex bg-indigo-50 p-4 rounded-2xl text-indigo-600 mx-auto">
                    <BookOpen size={36} className="stroke-[1.5]" />
                  </div>
                  <h1 className="font-sans font-black text-2xl sm:text-3xl tracking-tight text-gray-900">
                    大五人格 60题标准量表
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                    大五人格（Big Five）在学术界与高校教学中公信度极高，包含外向性、宜人性、尽责性、情绪不稳定性和开放性五个核心维度。
                  </p>
                </div>

                <div className="border-t border-b border-gray-50 py-5 space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">1</span>
                    <p>
                      <strong>60 道客观问卷: </strong>
                      题目采用5分制选择（非常不符合到非常符合），耗时约 <strong>5-10 分钟</strong>。
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">2</span>
                    <p>
                      <strong>自动进行反向计分: </strong>
                      系统集成正向与反向计分数据映射规则，平均结果更加精确真实，无须人工折算。
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">3</span>
                    <p>
                      <strong>支持复制/打印: </strong>
                      测评完成即可实时看到雷达图及分析。可便捷复制文字版直接向老师、班长提交汇报。
                    </p>
                  </div>
                </div>

                {/* Info Gathering Form */}
                <form onSubmit={handleStart} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="student-name" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        学生姓名 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        required
                        placeholder="请输入姓名"
                        value={studentInfo.name}
                        onChange={(e) => setStudentInfo((prev) => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all font-sans text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="student-id" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        学号 / 编号 <span className="text-gray-300">(选填)</span>
                      </label>
                      <input
                        id="student-id"
                        type="text"
                        placeholder="请输入学号"
                        value={studentInfo.studentId}
                        onChange={(e) => setStudentInfo((prev) => ({ ...prev, studentId: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all font-sans text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2.5 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/30 text-xs text-indigo-700 leading-relaxed font-sans">
                    <Info size={16} className="shrink-0 mt-0.5 text-indigo-500" />
                    <div>
                      <strong>保密与真实提示: </strong>
                      测评属于心理学和行为习惯调查，不涉及是非对错。为了获得最准确的测评轮廓，请依直觉的第一反应勾选。
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full font-sans font-black bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3.5 px-6 transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2 transform cursor-pointer"
                  >
                    <span>开始测评 (60题)</span>
                    <ChevronRight size={18} />
                  </button>
                </form>
              </div>

              {/* Minimal footer logo with subtle academic tone */}
              <div className="flex justify-center text-center text-xs text-gray-400 font-sans mt-8 gap-4">
                <span>International Personality Item Pool (IPIP) 规范</span>
                <span className="text-gray-300">|</span>
                <span>NEO-FFI 60 标准模型</span>
              </div>
            </motion.div>
          )}

          {/* QUIZ METHOD WIZARD STEP */}
          {step === 'quiz' && (
            <motion.div
              key="quiz-panel"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Stepper progress meter */}
              <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm flex items-center justify-between flex-wrap gap-4 font-sans">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-extrabold flex items-center justify-center text-sm font-mono shrink-0">
                    {quizPage + 1}
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-gray-500">做题页码</h3>
                    <span className="text-xs font-bold text-gray-800">第 {quizPage + 1} / {TOTAL_PAGES} 页</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="flex-1 max-w-sm h-2 bg-gray-100 rounded-full overflow-hidden mx-4 hidden md:block">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-gray-400">答题卡填涂</span>
                  <p className="text-xs font-bold text-gray-700 font-mono">已做 {completedCount} / 60 题</p>
                </div>
              </div>

              {/* Page Questions list block */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8 space-y-6">
                
                {/* Visual indicator alert for error validation on current page */}
                {validationErrors.length > 0 && (
                  <div className="bg-red-50 text-red-700 border border-red-100 p-4 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm font-sans animate-bounce">
                    <CheckCircle2 className="shrink-0 text-red-500" size={16} />
                    <span>本页仍有问题未填涂，请点击选项完成，方可进入下一页。</span>
                  </div>
                )}

                <div className="divide-y divide-gray-100">
                  {getCurrentPageQuestions().map((question, index) => {
                    const questionAnswer = answers[question.id];
                    const hasError = validationErrors.includes(question.id);
                    const globalIndex = quizPage * QUESTIONS_PER_PAGE + index;

                    return (
                      <div
                        key={question.id}
                        id={`q-item-${question.id}`}
                        className={`py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 first:pt-0 last:pb-0 transition-colors ${
                          hasError ? 'bg-rose-50/40 px-3 rounded-xl' : ''
                        }`}
                      >
                        {/* Question label */}
                        <div className="space-y-1.5 md:max-w-md">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-extrabold text-indigo-600">
                              Q{globalIndex + 1}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded font-medium">
                              学术项
                            </span>
                          </div>
                          <p className="font-sans font-bold text-gray-800 text-sm sm:text-base leading-relaxed">
                            {question.text}
                          </p>
                        </div>

                        {/* Likert Scale selection layout */}
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex justify-between w-full max-w-sm text-[10px] text-gray-400 font-sans px-1 sm:hidden">
                            <span>非常不符合</span>
                            <span>非常符合</span>
                          </div>
                          
                          <div className="flex items-center justify-between gap-1 sm:gap-2.5 w-full max-w-sm rounded-xl bg-slate-50 p-1 border border-slate-100/50">
                            {[1, 2, 3, 4, 5].map((score) => {
                              const labels = ['非常不符合', '比较不符合', '中立', '比较符合', '非常符合'];
                              const isSelected = questionAnswer === score;

                              return (
                                <button
                                  key={score}
                                  type="button"
                                  onClick={() => handleSelectOption(question.id, score)}
                                  className={`relative z-10 flex-1 flex flex-col items-center justify-center h-10 rounded-lg text-xs font-semibold select-none cursor-pointer border transition-all ${
                                    isSelected
                                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm font-bold'
                                      : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                                  }`}
                                  title={labels[score - 1]}
                                >
                                  <span className="font-mono text-[13px]">{score}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="hidden sm:flex justify-between w-full max-w-sm text-[9px] text-gray-400 font-sans leading-none px-1">
                            <span>非常不符合</span>
                            <span>比较不符合</span>
                            <span>中立</span>
                            <span>比较符合</span>
                            <span>非常符合</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer controller back / forward pagers */}
                <div className="border-t border-slate-100 pt-6 flex items-center justify-between gap-4 font-sans print:hidden">
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    disabled={quizPage === 0}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      quizPage === 0
                        ? 'opacity-40 cursor-not-allowed text-gray-400 bg-gray-50'
                        : 'text-gray-600 bg-slate-50 hover:bg-slate-100 cursor-pointer'
                    }`}
                  >
                    <ChevronLeft size={16} />
                    <span>上一页</span>
                  </button>

                  <div className="hidden sm:block text-xs text-gray-400 font-mono">
                    已答控: {completedCount}/60 题 (第 {quizPage + 1}/{TOTAL_PAGES} 页)
                  </div>

                  <button
                    type="button"
                    onClick={handleNextPage}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all shadow-md shadow-indigo-100 cursor-pointer"
                  >
                    <span>{quizPage === TOTAL_PAGES - 1 ? '提交并生成报告' : '下一页'}</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* REPORT RESULTS DISPLAY */}
          {step === 'report' && (
            <motion.div
              key="report-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ReportView
                scores={getCalculatedScores()}
                studentInfo={studentInfo}
                onRestart={handleRestart}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
