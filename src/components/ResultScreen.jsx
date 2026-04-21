import { CheckCircle, Banknote, Star, RotateCcw, Download, Share2 } from 'lucide-react';

export default function ResultScreen({ trustScore, answers, onFinish }) {
  const loanAmount =
    trustScore >= 85
      ? '₹5,00,000'
      : trustScore >= 70
      ? '₹2,50,000'
      : '₹1,00,000';

  const loanRate =
    trustScore >= 85 ? '8.5%' : trustScore >= 70 ? '10.2%' : '13.5%';

  const grade =
    trustScore >= 85
      ? { label: 'Excellent', color: 'from-emerald-400 to-teal-500', text: 'text-emerald-600 dark:text-emerald-400' }
      : trustScore >= 70
      ? { label: 'Good', color: 'from-amber-400 to-orange-500', text: 'text-amber-600 dark:text-amber-400' }
      : { label: 'Fair', color: 'from-red-400 to-rose-500', text: 'text-red-500' };

  return (
    <div className="space-y-6">
      {/* Success header */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-200 dark:shadow-emerald-900">
          <CheckCircle size={32} className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Verification Complete!</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {answers?.name ? `Welcome, ${answers.name}!` : 'Your identity has been verified successfully.'}
          </p>
        </div>
      </div>

      {/* Trust Score card */}
      <div className={`rounded-2xl bg-gradient-to-br ${grade.color} p-px shadow-lg`}>
        <div className="rounded-2xl bg-white dark:bg-gray-900 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">Trust Score</p>
              <p className="text-5xl font-extrabold text-gray-900 dark:text-white mt-1">{trustScore}</p>
              <p className={`text-sm font-bold mt-0.5 ${grade.text}`}>{grade.label}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(trustScore / 20) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 dark:text-gray-700 fill-current'}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${grade.color} transition-all duration-1000`}
              style={{ width: `${trustScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Loan Offer */}
      <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-900/20 dark:to-blue-900/10 border border-sky-200 dark:border-sky-800 p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-sm">
            <Banknote size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">Pre-Approved Loan Offer</p>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Based on your verified profile</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Loan Amount', value: loanAmount },
            { label: 'Interest Rate', value: `${loanRate} p.a.` },
            { label: 'Tenure', value: '12–60 months' },
            { label: 'Processing', value: 'Zero Fee' },
          ].map(({ label, value }) => (
            <div key={label} className="p-3 rounded-xl bg-white dark:bg-gray-800/60 border border-sky-100 dark:border-sky-900/40">
              <p className="text-xs text-gray-400 dark:text-gray-500">{label}</p>
              <p className="text-sm font-bold text-gray-800 dark:text-white mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      {(answers?.name || answers?.type) && (
        <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-4 space-y-2">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Your Profile</p>
          {answers.name && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Name</span>
              <span className="font-semibold text-gray-800 dark:text-white">{answers.name}</span>
            </div>
          )}
          {answers.type && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Status</span>
              <span className="font-semibold text-gray-800 dark:text-white">{answers.type}</span>
            </div>
          )}
          {answers.org && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">{answers.type === 'Student' ? 'College' : 'Company'}</span>
              <span className="font-semibold text-gray-800 dark:text-white">{answers.org}</span>
            </div>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div className="grid grid-cols-3 gap-3">
        <button className="flex flex-col items-center gap-1.5 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-sky-400 transition-colors text-gray-600 dark:text-gray-300">
          <Download size={16} />
          <span className="text-xs font-medium">Download</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-sky-400 transition-colors text-gray-600 dark:text-gray-300">
          <Share2 size={16} />
          <span className="text-xs font-medium">Share</span>
        </button>
        <button
          onClick={onFinish}
          className="flex flex-col items-center gap-1.5 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-sky-400 transition-colors text-gray-600 dark:text-gray-300"
        >
          <RotateCcw size={16} />
          <span className="text-xs font-medium">Restart</span>
        </button>
      </div>

      <button
        onClick={onFinish}
        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-pink-500 text-white font-bold text-sm hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-sky-200 dark:shadow-sky-900"
      >
        Finish Verification
      </button>
    </div>
  );
}
