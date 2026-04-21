import { useState } from 'react';
import { CreditCard, Camera, CheckCircle, User, Calendar, ShieldCheck, Fingerprint, ChevronRight, Loader } from 'lucide-react';

const FAKE_DOC = {
  name: 'Aryan Sharma',
  dob: '15 March 2001',
  docId: 'DL-MH-2401-9876543',
  type: 'Driving Licence',
};

export default function DocumentCapture({ onNext, answers }) {
  const [captured, setCaptured] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCapture = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCaptured(true);
    }, 2000);
  };

  const checks = [
    { label: 'Document Verified', done: captured },
    { label: 'Identity Match', done: captured },
    { label: 'Voice Verified', done: captured },
    { label: 'Liveness Check', done: captured },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Document Verification</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Capture or upload your government-issued ID</p>
      </div>

      {/* Document frame */}
      <div className="relative rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-800/50 overflow-hidden">
        {!captured ? (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            {/* Card mockup */}
            <div className="w-56 h-32 rounded-xl bg-gradient-to-br from-sky-600 to-blue-800 shadow-xl flex flex-col justify-between p-4 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="absolute rounded-full border border-white/30" style={{ width: `${60 + i * 20}px`, height: `${60 + i * 20}px`, top: '-20px', right: '-20px' }} />
                ))}
              </div>
              <div className="flex justify-between items-start">
                <div className="w-8 h-6 rounded bg-amber-400/80" />
                <CreditCard size={18} className="text-white/60" />
              </div>
              <div>
                <p className="text-white/60 text-xs">National ID</p>
                <p className="text-white text-sm font-bold tracking-wide">XXXX XXXX XXXX</p>
              </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-xs">
              Hold your ID card up to the camera or click the button below
            </p>

            <button
              onClick={handleCapture}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md shadow-sky-200 dark:shadow-sky-900 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Camera size={16} />
                  Capture ID
                </>
              )}
            </button>
          </div>
        ) : (
          /* Document data */
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle size={18} />
              <span className="text-sm font-semibold">Document Captured Successfully</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: User, label: 'Full Name', value: answers?.name || FAKE_DOC.name },
                { icon: Calendar, label: 'Date of Birth', value: FAKE_DOC.dob },
                { icon: CreditCard, label: 'Document Type', value: FAKE_DOC.type },
                { icon: Fingerprint, label: 'Document ID', value: FAKE_DOC.docId },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="p-3 rounded-xl bg-white dark:bg-gray-700/60 border border-gray-100 dark:border-gray-600">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon size={12} className="text-sky-500" />
                    <span className="text-xs text-gray-400 dark:text-gray-500">{label}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Checklist */}
      <div className="rounded-2xl bg-white dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 p-4 space-y-2.5">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Verification Checklist</p>
        {checks.map(({ label, done }) => (
          <div key={label} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
              done ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-700'
            }`}>
              {done ? <CheckCircle size={12} className="text-white" /> : <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500" />}
            </div>
            <span className={`text-sm transition-colors duration-300 ${done ? 'text-gray-800 dark:text-white font-medium' : 'text-gray-400 dark:text-gray-500'}`}>
              {label}
            </span>
            {done && (
              <div className="ml-auto">
                <ShieldCheck size={14} className="text-emerald-500" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Continue */}
      {captured && (
        <button
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-pink-500 text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md"
        >
          Calculate Trust Score
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
