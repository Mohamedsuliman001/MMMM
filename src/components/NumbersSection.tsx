/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Volume2, Star, Sparkles } from 'lucide-react';
import { NUMBERS_DATA } from '../data/learningData';
import { NumberItem } from '../types';
import { speakText, soundEffects, playSynthesizedBeep } from '../utils/audioHelper';

interface NumbersSectionProps {
  isMuted: boolean;
}

export default function NumbersSection({ isMuted }: NumbersSectionProps) {
  const [selectedNumber, setSelectedNumber] = useState<NumberItem>(NUMBERS_DATA[0]);
  const [clickedStars, setClickedStars] = useState<boolean[]>([]);

  // نهيئ النجوم التي تم كبسها مع تغيير الرقم النشط
  useEffect(() => {
    setClickedStars(new Array(selectedNumber.numberValue).fill(false));
  }, [selectedNumber]);

  const handleSelectNumber = (item: NumberItem) => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    setSelectedNumber(item);
    speakText(item.voiceText);
  };

  const playVoice = (item: NumberItem) => {
    if (!isMuted) {
      soundEffects.playSparkle();
    }
    speakText(item.voiceText);
  };

  // تفاعل عند كبس نجمة منفردة للعد الموسيقي التفاعلي (مفهوم رائع للوسائط المتعددة)
  const handleStarClick = (idx: number) => {
    // تشغيل نغمة ممتازة متصاعدة تعتمد على رقم النجمة التي تم الضغط عليها
    const baseFreq = 440; // Note A4
    const freqStep = 100;
    const targetFreq = baseFreq + (idx * freqStep);
    
    playSynthesizedBeep(targetFreq, 0.2, 'sine', 0.15);
    
    // تعليم النجمة كـ مكبسوسة
    const updated = [...clickedStars];
    updated[idx] = true;
    setClickedStars(updated);

    // نطق الرقم الفرعي باللغة العربية لمساعدة طفل على العد!
    const numbersInArabic = ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];
    speakText(numbersInArabic[idx]);
  };

  return (
    <section className="py-2" id="numbers-learning-section" dir="rtl">
      
      {/* Intro Header */}
      <div className="bg-amber-400 rounded-[40px] p-6 text-white shadow-xl mb-8 relative select-none border-4 border-yellow-300">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10 text-right">
          <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase inline-flex items-center gap-1.5 mb-2">
            ⭐ قسم الأرقام والعد التفاعلي
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-2 font-sans">
            لعبة الأرقام والعد الغنائية 🎵
          </h2>
          <p className="text-amber-50 text-sm max-w-xl font-bold">
            تعلم الأرقام من ١ إلى ١٠. اضغط على النجمات البراقة تحت الرقم النشط لتعدها واحدة تلو الأخرى بنبرات موسيقية ممتعة!
          </p>
        </div>
      </div>

      {/* Main Focus Counter Display */}
      <div className="bg-white rounded-[40px] p-6 sm:p-8 border-4 border-amber-400 shadow-xl mb-6 relative hover:shadow-2xl transition-all duration-300">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left: Giant numeric display */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            
            {/* Playful layered numbers */}
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 bg-amber-50 rounded-full flex items-center justify-center border-4 border-solid border-amber-300 shadow-inner">
              <span className="text-8xl sm:text-9xl font-black text-amber-500 select-none animate-bounce">
                {selectedNumber.arabicNumeral}
              </span>
              <div className="absolute bottom-1 right-2 text-3xl font-bold text-slate-300 pointer-events-none select-none">
                {selectedNumber.numberValue}
              </div>
            </div>

            <p className="mt-4 text-sm font-black text-slate-500 tracking-tight">
              رقم {selectedNumber.word}
            </p>
          </div>

          {/* Center: Detail and Speech Trigger */}
          <div className="md:col-span-8">
            <div className="text-right">
              
              <div className="flex items-center gap-2 mb-3">
                <span className="text-4xl">🎉</span>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-800">
                  هل يمكنك عد النجمات البراقة؟
                </h3>
              </div>

              <p className="text-slate-600 font-bold text-base sm:text-lg mb-4">
                اضغط على كل نجمة لسماع نبرة البيانو الفوري وعد الرقم بصوت عالٍ!
              </p>

              {/* Dynamic Grid of Spawning Count Elements with Vibrant Style */}
              <div className="flex flex-wrap gap-4 p-4 bg-amber-50/50 border-4 border-dashed border-amber-300 rounded-[32px] min-h-[110px] items-center justify-center mb-5">
                {Array.from({ length: selectedNumber.numberValue }).map((_, idx) => {
                  const clicked = clickedStars[idx];
                  return (
                    <button
                      key={idx}
                      id={`star-${idx}`}
                      onClick={() => handleStarClick(idx)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer relative shadow-md transform active:scale-95 hover:scale-110 transition-all ${
                        clicked 
                          ? 'bg-amber-400 text-white border-2 border-amber-500' 
                          : 'bg-white text-amber-400 border-2 border-dashed border-amber-300'
                      }`}
                    >
                      <Star className={`w-8 h-8 ${clicked ? 'fill-white animate-spin' : ''}`} />
                      
                      {/* Badge numbers inside elements to learn mapping */}
                      <span className={`absolute -top-1 -right-1 text-xs font-black min-w-5 h-5 rounded-full px-1 flex items-center justify-center shadow-sm ${
                        clicked ? 'bg-amber-600 text-white' : 'bg-gray-100 text-slate-600'
                      }`}>
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action listen buttons with flat 3D effects */}
              <div className="flex flex-wrap gap-3">
                <button
                  id="speak-number-voice-btn"
                  onClick={() => playVoice(selectedNumber)}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-black text-sm sm:text-base cursor-pointer transform hover:scale-102 transition-all shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none"
                >
                  <Volume2 className="w-5 h-5 animate-pulse" />
                  <span>اسمع النطق والاسم كاملة 🔊</span>
                </button>

                <button
                  id="reset-stars-btn"
                  onClick={() => setClickedStars(new Array(selectedNumber.numberValue).fill(false))}
                  className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer border-2 border-slate-300 hover:scale-102 transition-all active:translate-y-0.5"
                >
                  إعادة العد من جديد 🔄
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Numerical Selection cards */}
      <div>
        <h4 className="text-xl font-black text-slate-800 mb-4 text-right">🎁 اختر رقماً آخر لتكتشف نجماته:</h4>
        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-10 gap-3" id="numbers-grid">
          {NUMBERS_DATA.map((item) => {
            const isSelected = selectedNumber.id === item.id;
            return (
              <button
                key={item.id}
                id={`number-card-${item.id}`}
                onClick={() => handleSelectNumber(item)}
                className={`p-4 rounded-3xl border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-150 select-none transform hover:scale-105 ${
                  isSelected
                    ? 'bg-amber-400 border-amber-500 text-white shadow-[0_4px_0_#b45309] -translate-y-1'
                    : `bg-white border-gray-200 text-slate-700 hover:bg-amber-50 hover:border-amber-300 shadow-sm active:translate-y-0.5`
                }`}
              >
                <span className="text-5xl font-black mb-1">{item.arabicNumeral}</span>
                <span className="text-xs font-extrabold">{item.word}</span>
                <span className="text-[10px] opacity-70 mt-0.5">({item.numberValue})</span>
              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
}
