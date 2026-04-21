import { Shield, Zap, Lock, CheckCircle } from 'lucide-react';

const stepLabels = {
  1: 'Start with a quick face scan — takes less than 10 seconds.',
  2: 'Answer a few simple questions so we can know you better.',
  3: 'Upload or capture your government-issued ID for verification.',
  4: 'Your trust score is being calculated in real time.',
  5: 'You\'re all set — your identity has been verified!',
};

const features = [
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    desc: 'End-to-end encrypted with AES-256 and zero data retention.',
    color: 'from-sky-500 to-blue-600',
  },
  {
    icon: Zap,
    title: 'Instant Verification',
    desc: 'AI-powered checks complete in under 30 seconds.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    desc: 'Your biometric data is never stored on our servers.',
    color: 'from-emerald-400 to-teal-500',
  },
];

export default function HeroLeft({ step }) {
  return (
    <div className="space-y-10">
      {/* Headline */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 text-xs font-semibold tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
          AI-Powered KYC
        </div>
        <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight text-gray-900 dark:text-white">
          Secure.{' '}
          <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
            Simple.
          </span>
          <br />
          <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
            Seamless.
          </span>
        </h1>
        <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-md">
          {stepLabels[step] || 'Complete your identity verification in minutes with our AI-powered video KYC system.'}
        </p>
      </div>

      {/* Trust badges */}
      <div className="flex items-center gap-4 flex-wrap">
        {['ISO 27001', 'SOC 2 Type II', 'GDPR Compliant'].map((badge) => (
          <div key={badge} className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
            <CheckCircle size={13} className="text-emerald-500" />
            {badge}
          </div>
        ))}
      </div>

      {/* Feature cards */}
      <div className="grid gap-4">
        {features.map(({ icon: Icon, title, desc, color }) => (
          <div
            key={title}
            className="flex items-start gap-4 p-4 rounded-2xl bg-white/70 dark:bg-gray-800/50 border border-gray-200/60 dark:border-gray-700/60 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
              <Icon size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-white">{title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { value: '2M+', label: 'Verified Users' },
          { value: '99.8%', label: 'Accuracy Rate' },
          { value: '<30s', label: 'Avg Time' },
        ].map(({ value, label }) => (
          <div key={label} className="text-center p-3 rounded-2xl bg-white/70 dark:bg-gray-800/50 border border-gray-200/60 dark:border-gray-700/60">
            <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
