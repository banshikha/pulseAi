import { Video, MessageSquare, FileText, TrendingUp } from 'lucide-react';

const STEPS = [
  { label: 'Face', icon: Video },
  { label: 'Questions', icon: MessageSquare },
  { label: 'Document', icon: FileText },
  { label: 'Score', icon: TrendingUp },
];

export default function StepIndicator({ currentStep }) {
  // currentStep is 1-indexed (1=camera,2=questions,3=document,4=trust)
  const activeIndex = currentStep - 1;

  return (
    <div className="flex items-center justify-center gap-0">
      {STEPS.map(({ label, icon: Icon }, idx) => {
        const isComplete = idx < activeIndex;
        const isActive = idx === activeIndex;

        return (
          <div key={label} className="flex items-center">
            {/* Step node */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isComplete
                    ? 'bg-emerald-500 shadow-md shadow-emerald-200 dark:shadow-emerald-900'
                    : isActive
                    ? 'bg-gradient-to-br from-sky-500 to-blue-600 shadow-md shadow-sky-200 dark:shadow-sky-900'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Icon
                  size={15}
                  className={
                    isComplete || isActive
                      ? 'text-white'
                      : 'text-gray-400 dark:text-gray-500'
                  }
                />
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isComplete
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : isActive
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {label}
              </span>
            </div>

            {/* Connector */}
            {idx < STEPS.length - 1 && (
              <div className="w-10 sm:w-14 h-0.5 mb-5 mx-1 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-700"
                  style={{ width: isComplete ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
