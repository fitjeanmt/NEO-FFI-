import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RadarChart } from './RadarChart';
import { DimensionCard } from './DimensionCard';
import { DimensionScores, StudentInfo, Dimension } from '../types';
import { DIMENSION_LABELS } from '../questions';
import { Copy, Printer, RotateCcw, Share2, ClipboardCheck, Sparkles, AlertCircle } from 'lucide-react';

interface ReportViewProps {
  scores: DimensionScores;
  studentInfo: StudentInfo;
  onRestart: () => void;
}

export const ReportView: React.FC<ReportViewProps> = ({ scores, studentInfo, onRestart }) => {
  const [copied, setCopied] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // Get current date string
  const testDate = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const dimensionsList: Dimension[] = ['E', 'A', 'C', 'N', 'O'];

  // Helper: Find top dominant traits & explanation
  const getDominantTrait = (): { title: string; subtitle: string; desc: string } => {
    // Sort dimensions by score (ignoring N raw direction because N and Stability are dual, but let's look at absolute scores)
    const sorted = dimensionsList
      .map((d) => ({ key: d, score: scores[d] }))
      .sort((a, b) => b.score - a.score);

    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    // High Conscientiousness + Low Neuroticism
    if (scores.C >= 3.8 && scores.N < 2.5) {
      return {
        title: '卓越执行者 (The Anchor)',
        subtitle: '高自律性 & 极高情绪稳定性',
        desc: '你是一个非常靠谱、意志坚定的实干家。在重大任务前，你能够保持绝对的冷静；面对诱惑和枯燥时，你拥有超凡的自律抗压能力，能长远、高水平地达成目标。',
      };
    }
    // High Extraversion + High Agreeableness
    if (scores.E >= 3.8 && scores.A >= 3.8) {
      return {
        title: '温馨社交枢纽 (The Connector)',
        subtitle: '高社交热情 & 强同理心',
        desc: '你在人群中闪闪发光。你天生热爱与人联结，且富有无私的同情心，擅长营造温暖融洽的群体氛围，善于包容和赞美他人，是人际交往中极具亲和力的核心。',
      };
    }
    // High Openness + High Extraversion
    if (scores.O >= 3.8 && scores.E >= 3.8) {
      return {
        title: '先锋创新探索家 (The Pioneer)',
        subtitle: '极强想象力 & 充沛探索活力',
        desc: '你对世界充满了强烈的好奇。你喜爱艺术与抽象思辨，又绝不吝啬将想法付诸践行，乐于尝试新鲜事物并带动身边的人一起冒险，是打破常规的创意领袖。',
      };
    }
    // High Conscientiousness + High Agreeableness
    if (scores.C >= 3.8 && scores.A >= 3.8) {
      return {
        title: '奉献型守护者 (The Guardian)',
        subtitle: '极高责任感 & 乐于利他',
        desc: '你是一个恪尽职守而温暖的倾听者。你在对组织和自我严格要求的同时，能极尽真诚地关照弱者及同桌伙伴，重视承诺，是人际和科研中极佳的基石伙伴。',
      };
    }

    // Default combinations based on general highest score
    switch (highest.key) {
      case 'E':
        return {
          title: '活力引路人 (Extraversive Charisma)',
          subtitle: '外向性性格主导',
          desc: '你擅长在社交中汲取养分，思维活跃且表现极具感召力，乐意去连接陌生事物。',
        };
      case 'A':
        return {
          title: '平和协作者 (Agreeable Harmony)',
          subtitle: '宜人性性格主导',
          desc: '你高度看重人际和谐，天生同理心极强，善意满满，总能在沟通中促达成双赢和解。',
        };
      case 'C':
        return {
          title: '严谨精进达人 (Conscientious Organizer)',
          subtitle: '尽责性性格主导',
          desc: '你条理分明、目标坚定，拥有扎实的时间秩序管理习惯，致力于不断追求卓越完美的现实表现。',
        };
      case 'O':
        return {
          title: '深造创想思想家 (Open Minded Skeptic)',
          subtitle: '开放性性格主导',
          desc: '你对美、知识、多元思潮毫无抵抗力，喜欢钻研超越日常的小众论调，不愿受限。',
        };
      case 'N':
      default:
        // High N
        if (highest.score >= 3.8) {
          return {
            title: '感性敏锐艺术家 (Sensing Soul)',
            subtitle: '神经质/丰富情感主导',
            desc: '你的情绪天线极为细密灵敏。虽然对外界变化容易产生焦虑，但这也赋予了你极强的艺术共鸣力以及无微不至的细节预警天赋。',
          };
        } else {
          // All scores are close/medium
          return {
            title: '均衡多面手 (Balanced Generalist)',
            subtitle: '均衡型人格表现',
            desc: '你的大五各项得分十分均衡，这证明你在不同环境、面对不同群体时，拥有完美的自适空间，适应能力极强。',
          };
        }
    }
  };

  const personalityProfile = getDominantTrait();

  // Handle printing / saving PDF
  const handlePrint = () => {
    window.print();
  };

  // Plaintext copying helper (Frictionless student submission)
  const handleCopyReport = async () => {
    const textReport = `【大五人格 60题专业测评（IPIP-NEO-60）测评报告】
--------------------------------------------------
学生基本信息:
姓名: ${studentInfo.name || '未填'}
学号/编号: ${studentInfo.studentId || '未填'}
测试完成日期: ${testDate}

大五特质得分详情 (1.0 - 5.0分制, 越高代表该特质越倾向明显):
1. [E] 外向性 (Extraversion) : ${scores.E.toFixed(2)} 分 (主打社交活力、热情度)
2. [A] 宜人性 (Agreeableness) : ${scores.A.toFixed(2)} 分 (主打善良互助、信任妥协)
3. [C] 尽责性 (Conscientiousness) : ${scores.C.toFixed(2)} 分 (主打安排条理、自律克己)
4. [N] 情绪不稳定性 (Neuroticism) : ${scores.N.toFixed(2)} 分 (情绪易感性、复原能力)
5. [O] 开放性 (Openness to Exp.) : ${scores.O.toFixed(2)} 分 (主打想象创意、知识探求)

主导人格轮廓: 【${personalityProfile.title}】
核心标语: ${personalityProfile.subtitle}
深度解读: ${personalityProfile.desc}

* 感谢您参与本次由学术大五人格 (IPIP-NEO-60) 完成的标准心理常模分析报告。`;

    try {
      await navigator.clipboard.writeText(textReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert('抱歉，复制失败，请手动选择文字进行复制。');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 print:p-0 print:space-y-4">
      {/* Action panel (Hidden when printing) */}
      <div className="bg-white/95 sticky top-4 z-40 backdrop-blur-md px-5 py-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-3 items-center justify-between print:hidden">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="font-sans font-medium text-sm text-gray-700">我的测评报告已生成</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleCopyReport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-medium bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <ClipboardCheck size={16} className="text-indigo-600 animate-scale" />
                <span>已成功复制!</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>复制文本报告 (提交老师)</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 transition-all cursor-pointer"
          >
            <Printer size={16} />
            <span>打印 / 保存为 PDF</span>
          </button>

          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-medium bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 transition-all cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>重新做题</span>
          </button>
        </div>
      </div>

      {/* Target printable report container */}
      <div
        ref={reportRef}
        className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 md:p-10 space-y-8 print:border-none print:shadow-none print:p-0"
      >
        {/* Academic Header */}
        <div className="border-b border-gray-100 pb-6 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-sans font-bold text-indigo-600 tracking-widest uppercase bg-indigo-50 px-3 py-1 rounded-md">
              Psychological Assessment Report
            </span>
            <h1 className="font-sans font-black tracking-tight text-gray-800 text-2xl md:text-3xl mt-2.5">
              大五人格 (IPIP-NEO-60) 专业测评报告
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              基于 60 题中文标准心理量表，多维度量化分析在高校、职场和长期规划中的性格轮廓
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-2 text-xs text-gray-500 font-sans md:text-right">
            <div>
              <span className="text-gray-400">测试对象: </span>
              <strong className="text-gray-700">{studentInfo.name || '未填'}</strong>
            </div>
            {studentInfo.studentId && (
              <div>
                <span className="text-gray-400">学号/编号: </span>
                <strong className="text-gray-700">{studentInfo.studentId}</strong>
              </div>
            )}
            <div>
              <span className="text-gray-400">时间: </span>
              <strong className="text-gray-700">{testDate}</strong>
            </div>
          </div>
        </div>

        {/* Holistic Profile Brief & Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-gray-100 pb-8">
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-sm">
              <RadarChart scores={scores} />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="bg-gradient-to-br from-indigo-50/70 to-blue-50/70 p-6 rounded-2xl border border-indigo-100/50">
              <div className="flex items-center gap-2 mb-2 text-indigo-800">
                <Sparkles size={18} className="text-indigo-600" />
                <span className="text-xs font-sans font-bold tracking-wider">PRIMARY PERSONALITY ROLE</span>
              </div>
              <h2 className="font-sans font-black text-xl md:text-2xl text-indigo-950">
                {personalityProfile.title}
              </h2>
              <p className="text-xs text-indigo-600 font-sans font-medium mt-0.5">
                {personalityProfile.subtitle}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed tracking-wide mt-3 border-t border-indigo-100/40 pt-3">
                {personalityProfile.desc}
              </p>
            </div>

            <div className="flex gap-3 bg-slate-50 p-4 rounded-xl border border-gray-100 text-gray-500 text-xs">
              <AlertCircle size={20} className="text-slate-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>计分科学说明: </strong>
                本测评总分为 1 到 5 分制。每个维度（如外向性、尽责性等）在经历正向/反向计分公式还原后，取 12 道对应问卷题目的平均得分。得分越偏离中间值 3.0，代表此项特质程度越发显著。
              </div>
            </div>
          </div>
        </div>

        {/* collapsible Detail Cards List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-sans font-black text-gray-800 text-lg md:text-xl flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
              五大核心特质深度剖析
            </h2>
            <span className="text-xs text-gray-400 font-sans print:hidden">建议点按以展开阅读优势与对应调适指南</span>
          </div>

          <div className="space-y-3.5">
            {dimensionsList.map((dim) => (
              <DimensionCard
                key={dim}
                dimensionKey={dim}
                score={scores[dim]}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-6 text-center text-[11px] text-gray-400 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 大五人格 (IPIP-NEO-60) 高校/学业性格测评常模。标准分值计算无误。</p>
          <p className="text-xs text-indigo-600/70 font-sans font-medium">测评通过 · 自律成长，追逐梦想</p>
        </div>
      </div>
    </div>
  );
};
