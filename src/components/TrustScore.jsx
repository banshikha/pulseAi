import { useEffect, useState } from 'react';
import { TrendingUp, ChevronRight, Activity, Shield, Brain } from 'lucide-react';

const SCORE_STAGES = [
  { score: 20, delay: 0, label: 'Initializing AI...' },
  { score: 50, delay: 1200, label: 'Analyzing documents...' },
  { score: 75, delay: 2600, label: 'Cross-referencing identity...' },
  { score: 85, delay: 4000, label: 'Running liveness check...' },
  { score: 88, delay: 5200, label: 'Finalizing score...' },
];

function ScoreRing({ score }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="160" height="160">
        {/* Background track */}
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Progress arc */}
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.8s ease' }}
        />
      </svg>
      <div className="text-center z-10">
        <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{score}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">/ 100</p>
      </div>
    </div>
  );
}

export default function TrustScore({ onNext }) {
  const [score, setScore] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers = [];
    SCORE_STAGES.forEach(({ score: s, delay }, i) => {
      timers.push(
        setTimeout(() => {
          setScore(s);
          setStageIdx(i);
          if (i === SCORE_STAGES.length - 1) {
            setTimeout(() => setDone(true), 1000);
          }
        }, delay)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const currentStage = SCORE_STAGES[stageIdx];
  const grade = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Fair';
  const gradeColor = score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : score >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-500';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Trust Score Analysis</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">AI is evaluating your identity in real time</p>
      </div>

      {/* Ring */}
      <div className="flex flex-col items-center gap-3">
        <ScoreRing score={score} />
        <div className="text-center">
          <p className={`text-lg font-bold ${gradeColor}`}>{grade}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Trust Rating</p>
        </div>
      </div>

      {/* Stage label */}
      <div className="flex items-center gap-2 justify-center">
        {!done ? (
          <>
            <Activity size={14} className="text-sky-500 animate-pulse" />
            <p className="text-sm text-sky-600 dark:text-sky-400 font-medium">{currentStage?.label}</p>
          </>
        ) : (
          <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">Analysis Complete!</p>
        )}
      </div>

      {/* Progress bar (stage) */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500">
          <span>Progress</span>
          <span>{Math.round((stageIdx / (SCORE_STAGES.length - 1)) * 100)}%</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-pink-500 transition-all duration-700"
            style={{ width: `${(stageIdx / (SCORE_STAGES.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Checks */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Shield, label: 'Document', done: stageIdx >= 1 },
          { icon: Brain, label: 'AI Match', done: stageIdx >= 2 },
          { icon: TrendingUp, label: 'Liveness', done: stageIdx >= 3 },
        ].map(({ icon: Icon, label, done: chkDone }) => (
          <div key={label} className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all duration-500 ${
            chkDone
              ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700'
              : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
          }`}>
            <Icon size={18} className={chkDone ? 'text-emerald-500' : 'text-gray-300 dark:text-gray-600'} />
            <span className={`text-xs font-medium ${chkDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-gray-400 dark:text-gray-500'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {done && (
        <button
          onClick={() => onNext(score)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md shadow-emerald-200 dark:shadow-emerald-900"
        >
          View Result
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
