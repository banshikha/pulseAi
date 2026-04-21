import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Briefcase, BookOpen } from 'lucide-react';

const QUESTIONS = [
  { id: 'name', text: 'Hi there! Welcome to PulseAI verification. Could you please tell me your full name?', type: 'text', placeholder: 'Enter your full name...' },
  { id: 'type', text: 'Great! Are you currently a student or working professionally?', type: 'choice', choices: [{ label: 'Student', icon: BookOpen }, { label: 'Working', icon: Briefcase }] },
  { id: 'org', text: null, type: 'text', placeholder: '' },
];

export default function QuestionFlow({ onNext }) {
  const [messages, setMessages] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [answers, setAnswers] = useState({});
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  const addBotMessage = (text) => {
    setMessages((prev) => [...prev, { role: 'bot', text, id: Date.now() }]);
  };

  useEffect(() => {
    setIsTyping(true);
    const timer = setTimeout(() => {
      setIsTyping(false);
      addBotMessage(QUESTIONS[0].text);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getOrgQuestion = (type) =>
    type === 'Student'
      ? 'What is the name of your college or university?'
      : 'What company do you currently work at?';

  const handleAnswer = (answer, questionId) => {
    const updated = { ...answers, [questionId]: answer };
    setAnswers(updated);

    setMessages((prev) => [...prev, { role: 'user', text: answer, id: Date.now() }]);
    setInputValue('');

    const nextIndex = currentQ + 1;

    if (questionId === 'type') {
      QUESTIONS[2] = {
        ...QUESTIONS[2],
        text: getOrgQuestion(answer),
        placeholder: answer === 'Student' ? 'Enter your college name...' : 'Enter your company name...',
      };
    }

    if (nextIndex < QUESTIONS.length) {
      setCurrentQ(nextIndex);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addBotMessage(QUESTIONS[nextIndex].text);
      }, 800);
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addBotMessage("Perfect! I've recorded all your details. Let's now verify your identity document.");
        setTimeout(() => onNext(updated), 1200);
      }, 800);
    }
  };

  const handleTextSubmit = (e) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    handleAnswer(inputValue.trim(), QUESTIONS[currentQ].id);
  };

  const currentQuestion = QUESTIONS[currentQ];
  const waitingForInput = !isTyping && currentQuestion?.type !== 'choice' && messages.length > 0;
  const waitingForChoice = !isTyping && currentQuestion?.type === 'choice' && messages.length > 0;
  const lastMessageIsBot = messages[messages.length - 1]?.role === 'bot';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quick Questions</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Answer a few questions to complete your profile</p>
      </div>

      {/* Progress */}
      <div className="flex gap-2">
        {QUESTIONS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              i < currentQ ? 'bg-emerald-500' : i === currentQ ? 'bg-gradient-to-r from-sky-500 to-pink-500' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>

      {/* Chat window */}
      <div className="h-72 overflow-y-auto rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'bot' ? 'bg-gradient-to-br from-sky-500 to-blue-600' : 'bg-gradient-to-br from-pink-500 to-rose-500'
            }`}>
              {msg.role === 'bot' ? <Bot size={13} className="text-white" /> : <User size={13} className="text-white" />}
            </div>
            {/* Bubble */}
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'bot'
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-sm shadow-sm'
                : 'bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-br-sm shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-end gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center flex-shrink-0">
              <Bot size={13} className="text-white" />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white dark:bg-gray-700 shadow-sm">
              <div className="flex gap-1 items-center">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-400"
                    style={{ animation: `bounce 1.2s ${i * 0.2}s infinite` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Choice buttons */}
      {waitingForChoice && lastMessageIsBot && (
        <div className="flex gap-3">
          {currentQuestion.choices.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => handleAnswer(label, currentQuestion.id)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold text-sm hover:border-sky-400 hover:text-sky-600 dark:hover:border-sky-500 dark:hover:text-sky-400 active:scale-95 transition-all"
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Text input */}
      {waitingForInput && lastMessageIsBot && currentQuestion.type === 'text' && (
        <form onSubmit={handleTextSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={currentQuestion.placeholder}
            autoFocus
            className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center text-white disabled:opacity-40 hover:opacity-90 active:scale-95 transition-all shadow-md shadow-sky-200 dark:shadow-sky-900"
          >
            <Send size={16} />
          </button>
        </form>
      )}

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}
