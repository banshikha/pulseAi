import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroLeft from './components/HeroLeft';
import Camera from './components/Camera';
import QuestionFlow from './components/QuestionFlow';
import DocumentCapture from './components/DocumentCapture';
import TrustScore from './components/TrustScore';
import ResultScreen from './components/ResultScreen';
import StepIndicator from './components/StepIndicator';

function App() {
  const [step, setStep] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [answers, setAnswers] = useState({});
  const [trustScore, setTrustScore] = useState(88);

  const handleQuestionsComplete = (ans) => {
    setAnswers(ans);
    setStep(3);
  };

  const handleTrustComplete = (score) => {
    setTrustScore(score);
    setStep(5);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 font-sans transition-colors duration-300">
        <Navbar darkMode={darkMode} toggleDark={() => setDarkMode(!darkMode)} />

        <div className="flex min-h-screen pt-16">
          {/* LEFT PANEL */}
          <div className="hidden lg:flex flex-col justify-center w-1/2 px-12 xl:px-20">
            <HeroLeft step={step} />
          </div>

          {/* RIGHT PANEL */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 lg:py-6">
            <div className="w-full max-w-md">
              {step === 1 && <Camera onNext={() => setStep(2)} />}
              {step === 2 && <QuestionFlow onNext={handleQuestionsComplete} />}
              {step === 3 && <DocumentCapture onNext={() => setStep(4)} answers={answers} />}
              {step === 4 && <TrustScore onNext={handleTrustComplete} />}
              {step === 5 && (
                <ResultScreen
                  trustScore={trustScore}
                  answers={answers}
                  onFinish={() => { setStep(1); setAnswers({}); }}
                />
              )}

              {step < 5 && (
                <div className="mt-8">
                  <StepIndicator currentStep={step} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
