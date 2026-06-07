/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Volume2, Award, ArrowRight, RefreshCw, Trophy, HelpCircle, CheckCircle, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningData';
import { QuizQuestion } from '../types';
import { speakText, soundEffects } from '../utils/audioHelper';

interface QuizSectionProps {
  isMuted: boolean;
}

export default function QuizSection({ isMuted }: QuizSectionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion: QuizQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  // عند تحميل سؤال جديد، نقوم بنطقه فورياً باللغة العربية لمساعدة الطفل على إدراك المطلوب دون عناء قراءة النص
  useEffect(() => {
    if (!quizFinished) {
      // نمهل الواجهة لحظة لتكتمل
      const timer = setTimeout(() => {
        speakQuestion(currentQuestion);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestionIndex, quizFinished]);

  const speakQuestion = (q: QuizQuestion) => {
    speakText(q.questionVoiceText);
  };

  const handleOptionClick = (option: string) => {
    if (isAnswered) return; // يمنع النقر المزدوج بعد الإجابة
    
    setSelectedOption(option);
    setIsAnswered(true);

    const checkCorrect = option === currentQuestion.correctAnswer;
    setIsCorrect(checkCorrect);

    if (checkCorrect) {
      if (!isMuted) {
        soundEffects.playSuccess();
      }
      setScore(prev => prev + 10); // زيادة النقاط
      speakText('أحسنت! إجابة صحيحة.. أنت عبقري ومميز جداً!');
    } else {
      if (!isMuted) {
        soundEffects.playFail();
      }
      speakText('حاول مرة أخرى يا بطل.. يمكنك فعلها!');
    }
  };

  const handleNextQuestion = () => {
    if (!isMuted) {
      soundEffects.playClick();
    }
    
    // الانتقال للسؤال التالي أو إنهاء اللعبة
    if (currentQuestionIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(null);
    } else {
      setQuizFinished(true);
      if (!isMuted) {
        soundEffects.playSuccess();
      }
      speakText(`رائع جداً! لقد أكملت اللعبة بنجاح وحصلت على ${score + (isCorrect ? 10 : 0)} نقطة! أنت مستكشف ذكي ومثالي.`);
    }
  };

  const handleRestartQuiz = () => {
    if (!isMuted) {
      soundEffects.playClick();
    }
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(null);
    setQuizFinished(false);
  };

  // تقدم اللعبة كنسبة مئوية
  const progressPercent = ((currentQuestionIndex) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section className="py-2" id="interactive-quiz-section" dir="rtl">
      
      {/* Quiz Intro Header */}
      <div className="bg-pink-500 rounded-[40px] p-6 text-white shadow-xl mb-8 relative select-none border-4 border-pink-300">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10 text-right flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase inline-flex items-center gap-1.5 mb-2">
              <Award className="w-3.5 h-3.5 animate-pulse" /> تحدي عباقرة الغد الصغار
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-1 font-sans">
              اختر الإجابة الصحيحة 🎮
            </h2>
            <p className="text-pink-50 text-sm font-bold">
              تحدي تفاعلي شيق يجمع بين الحروف، الأرقام والألوان والأشكال! اجمع بطلنا النقاط الكثيرة وتصدر لوحة الشرف!
            </p>
          </div>

          {/* Core Score Counter block */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border-2 border-white/30 flex items-center gap-3 shadow-md select-none">
            <Trophy className="w-8 h-8 text-yellow-300 fill-yellow-300 animate-spin" />
            <div className="text-right">
              <div className="text-xs text-pink-100 font-bold">نقاط البطل الحالية</div>
              <div className="text-2xl font-black text-white font-mono">{score} نقطة</div>
            </div>
          </div>
        </div>
      </div>

      {quizFinished ? (
        /* Winner Celebration Card Screen */
        <div className="bg-white rounded-[40px] p-8 border-4 border-yellow-400 shadow-2xl text-center select-none max-w-2xl mx-auto">
          <div className="w-24 h-24 bg-yellow-101 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-yellow-400 animate-bounce">
            <Trophy className="w-12 h-12 text-yellow-500 fill-yellow-400" />
          </div>

          <span className="text-xs font-black text-indigo-600 bg-indigo-50 border-2 border-indigo-200 px-4 py-1.5 rounded-full uppercase mb-2 inline-block">
            رائع جداً ومبهر!
          </span>
          <h3 className="text-4xl font-sans font-black text-slate-800 mb-3">
            تهانينا يا بطل المنهج الذكي! 🏆
          </h3>
          <p className="text-slate-650 text-slate-600 font-bold text-base sm:text-lg max-w-md mx-auto mb-6 leading-relaxed">
            لقد أنهيت جميع الأسئلة بذكاء ومهارة كبيرة وحصلت على رصيد نقاط رائع للغاية!
          </p>

          <div className="bg-amber-50 rounded-2xl p-6 border-4 border-dashed border-amber-300 max-w-sm mx-auto mb-8">
            <span className="text-xs text-amber-600 font-extrabold block mb-1">الرصيد الكلي للنقاط المجمعة:</span>
            <span className="text-4xl font-black text-amber-605 text-amber-600 font-mono">{score} / {QUIZ_QUESTIONS.length * 10}</span>
            <p className="text-xs text-amber-505 text-amber-500 font-bold mt-2">مستوى التقييم الحالي: ممتاز ومستكشف من الطراز الأول ⭐</p>
          </div>

          <button
            id="restart-quiz-btn"
            onClick={handleRestartQuiz}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-base mx-auto cursor-pointer shadow-[0_4px_0_#312e81] active:translate-y-1 active:shadow-none transform hover:scale-102 transition-transform"
          >
            <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
            <span>العب وتحدي نفسك من جديد 🔄</span>
          </button>
        </div>
      ) : (
        /* Game Arena card */
        <div className="bg-white rounded-[40px] p-6 sm:p-8 border-4 border-pink-400 shadow-xl mb-6 relative hover:shadow-2xl transition-all duration-300">
          
          {/* Question Level indicator progress */}
          <div className="mb-6 select-none">
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold mb-2">
              <span>السؤال {currentQuestionIndex + 1} من أصل {QUIZ_QUESTIONS.length}</span>
              <span className="font-mono">{Math.round(progressPercent)}% تم حلها</span>
            </div>
            {/* The actual Progress bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(5, progressPercent))}%` }}
              ></div>
            </div>
          </div>

          {/* Question Text block */}
          <div className="text-right mb-8 select-none">
            
            <div className="flex items-start gap-3 justify-start">
              
              <div className="bg-pink-100 p-3.5 rounded-2xl text-pink-600 mt-1 border-2 border-pink-200">
                <HelpCircle className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-2xl sm:text-3xl font-black text-slate-800 leading-snug">
                  {currentQuestion.questionText}
                </h4>
                
                {/* Audiovisual read Question trigger */}
                <button
                  id="speak-question-voice-btn"
                  onClick={() => speakQuestion(currentQuestion)}
                  className="mt-2 text-xs font-black text-pink-500 hover:text-pink-600 inline-flex items-center gap-1.5 cursor-pointer bg-pink-50 px-3 py-1.5 rounded-full border-2 border-pink-100"
                >
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span>اسمع قراءة السؤال الصوتي بصوت مسموع</span>
                </button>
              </div>

            </div>

          </div>

          {/* Interactive options grid with 3D vibrant effects */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrectAnswer = option === currentQuestion.correctAnswer;
              
              let cardStyle = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 shadow-[0_4px_0_#cbd5e1]';
              let badgeState = null;

              if (isAnswered) {
                if (isCorrectAnswer) {
                  // إبراز الإجابة الصحيحة باللون الأخضر فوراً
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-[0_4px_0_#10b981]';
                  badgeState = <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />;
                } else if (isSelected) {
                  // إبراز اختيار الطفل الخاطئ باللون الأحمر
                  cardStyle = 'bg-red-50 border-red-400 text-red-800 shadow-[0_4px_0_#f87171]';
                  badgeState = <XCircle className="w-5 h-5 text-red-550 text-red-500 shrink-0" />;
                } else {
                  cardStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-60 shadow-none scale-95';
                }
              }

              return (
                <button
                  key={idx}
                  id={`option-${idx}`}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(option)}
                  className={`p-6 rounded-3xl border-4 flex items-center justify-between gap-3 text-right font-black text-base sm:text-lg transition-all duration-150 select-none cursor-pointer transform ${
                    !isAnswered ? 'hover:scale-103 active:translate-y-1 active:shadow-none' : ''
                  } ${cardStyle}`}
                >
                  <span className="flex-1">{option}</span>
                  {badgeState}
                </button>
              );
            })}
          </div>

          {/* Dynamic Interactive Banner Feedback */}
          {isAnswered && (
            <div className={`p-5 rounded-3xl border-4 mb-8 select-none text-right flex items-center gap-4 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}>
              <span className="text-4xl">{isCorrect ? '🌟' : '💡'}</span>
              <div>
                <h5 className="text-lg font-black">{isCorrect ? 'أحسنت! إجابة صحيحة وممتازة 🎉' : 'حاول مرة أخرى يا شجاع!'}</h5>
                <p className="text-xs font-bold opacity-95 mt-0.5">
                  {isCorrect 
                    ? 'لقد حصلت على 10 نقاط إضافية! استمر في مواصلة هذا الذكاء الخارق.' 
                    : `الإجابة الصحيحة المقررة هي: "${currentQuestion.correctAnswer}". يمكنك الانتقال للسؤال التالي لتجريب حظك ومعرفتك!`
                  }
                </p>
              </div>
            </div>
          )}

          {/* Action Footer triggers */}
          <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-6 select-none">
            
            {/* Visual game aid hint */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400">تلميحة السؤال:</span>
              <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-2 flex items-center justify-center min-w-14 min-h-14 shadow-inner">
                {currentQuestion.visualHintType === 'color' ? (
                  <div 
                    className="w-10 h-10 rounded-full border-2 border-white shadow shadow-inner" 
                    style={{ backgroundColor: currentQuestion.visualHint }}
                  ></div>
                ) : (
                  <span className="text-2xl animate-spin" style={{ animationDuration: '6s' }}>{currentQuestion.visualHint}</span>
                )}
              </div>
            </div>

            {/* Next question trigger */}
            <button
              id="next-question-btn"
              disabled={!isAnswered}
              onClick={handleNextQuestion}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-full font-black text-sm sm:text-base cursor-pointer tracking-wide transform transition-all ${
                isAnswered
                  ? 'bg-pink-500 hover:bg-pink-600 text-white shadow-[0_4px_0_#9f1239] hover:scale-102 active:translate-y-1 active:shadow-none'
                  : 'bg-slate-100 text-slate-405 text-slate-400 border-2 border-slate-200 cursor-not-allowed opacity-50'
              }`}
            >
              <span>{currentQuestionIndex + 1 === QUIZ_QUESTIONS.length ? 'مطالعة النتائج النهائية' : 'السؤال التالي والممتع'}</span>
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>

          </div>

        </div>
      )}

    </section>
  );
}
