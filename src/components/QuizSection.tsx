import React, { useState } from 'react';
import { quizQuestions } from '../data/quizData';
import { Language, QuizQuestion } from '../types';
import { Award, CheckCircle, HelpCircle, RefreshCw, Volume2, XCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { speakText } from '../utils/tts';
import { CertificateModal } from './CertificateModal';

interface QuizSectionProps {
  seniorMode: boolean;
  lang: Language;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ seniorMode, lang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [userName, setUserName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const currentQ: QuizQuestion = quizQuestions[currentIndex];

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);

    const chosen = currentQ.options.find((o) => o.id === optionId);
    if (chosen && chosen.isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setShowCertificate(false);
  };

  const getQuestionText = () => {
    if (lang === 'kn') return currentQ.questionKn;
    if (lang === 'hi') return currentQ.questionHi;
    return currentQ.question;
  };

  const getExplanationText = () => {
    if (lang === 'kn') return currentQ.explanationKn;
    if (lang === 'hi') return currentQ.explanationHi;
    return currentQ.explanation;
  };

  return (
    <div className="space-y-6">
      {/* Quiz Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5" />
              Cyber Readiness Quiz
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {lang === 'kn' ? 'ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನ ಪರೀಕ್ಷೆ' : 'Test Your Fraud Detection Skills'}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Realistic fraud scenarios you might encounter daily. Answer all 8 questions to earn your official Certificate of Cyber Awareness.
            </p>
          </div>

          {!quizFinished && (
            <div className="flex items-center gap-4 self-start">
              <div className="text-right">
                <span className="text-xs font-bold text-slate-500 block">Question</span>
                <span className="text-lg font-black text-blue-600">
                  {currentIndex + 1} / {quizQuestions.length}
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-700 text-sm">
                Score: {score}
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {!quizFinished && (
          <div className="w-full h-2 bg-slate-100 rounded-full mt-6 overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Question Card */}
      {!quizFinished ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Category: {currentQ.category}
            </span>

            <button
              onClick={() => speakText(
                `${getQuestionText()}. Option A: ${currentQ.options[0].text}. Option B: ${currentQ.options[1].text}`,
                lang
              )}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 self-start"
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              Listen Question
            </button>
          </div>

          <div>
            <h3 className={`font-black text-slate-900 leading-snug ${seniorMode ? 'text-2xl' : 'text-lg md:text-xl'}`}>
              {getQuestionText()}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              let optionStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

              if (isAnswered) {
                if (option.isCorrect) {
                  optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-400';
                } else if (isSelected && !option.isCorrect) {
                  optionStyle = 'bg-red-50 border-red-500 text-red-950 ring-2 ring-red-400';
                } else {
                  optionStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                }
              }

              const textToRender = lang === 'kn' ? option.textKn : lang === 'hi' ? option.textHi : option.text;

              return (
                <button
                  key={option.id}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(option.id)}
                  className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${optionStyle} ${
                    seniorMode ? 'text-lg py-5' : 'text-sm'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {option.id.toUpperCase()}
                  </span>
                  <span className="flex-1 font-medium">{textToRender}</span>

                  {isAnswered && option.isCorrect && (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !option.isCorrect && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box when Answered */}
          {isAnswered && (
            <div className="mt-6 p-5 rounded-2xl bg-blue-50/70 border border-blue-200 animate-in fade-in space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Expert Explanation:
              </p>
              <p className="text-xs text-blue-950 font-medium leading-relaxed">
                {getExplanationText()}
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                {currentIndex < quizQuestions.length - 1 ? 'Next Question' : 'View Final Score'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Finished Summary */
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center max-w-2xl mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Sparkles className="w-10 h-10 text-amber-500" />
          </div>

          <div>
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-blue-100 text-blue-800">
              Quiz Evaluation Complete
            </span>
            <h3 className="text-3xl font-black text-slate-900 mt-3">
              Your Score: {score} out of {quizQuestions.length} ({Math.round((score / quizQuestions.length) * 100)}%)
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              {score >= 7
                ? 'Outstanding! You have elite cyber threat awareness and are well-protected against common fraud techniques.'
                : score >= 5
                ? 'Good effort! You know key basics, but make sure to review the Golden Rules for OTPs and QR codes.'
                : 'Need more practice. Review the 8 scams in the Directory to safeguard yourself and family members.'}
            </p>
          </div>

          {/* Certificate Generation Form */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              Enter your Name or College USN for the Official Certificate:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Vinay S / 4PM25CS177"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => setShowCertificate(true)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Claim Certificate
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz
            </button>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          userName={userName}
          score={score}
          totalQuestions={quizQuestions.length}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};
