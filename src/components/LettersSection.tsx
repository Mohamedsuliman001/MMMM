/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Volume2, Sparkles, BookOpen, ChevronLeft, Search } from 'lucide-react';
import { LETTERS_DATA } from '../data/learningData';
import { LetterItem } from '../types';
import { speakText, soundEffects } from '../utils/audioHelper';

interface LettersSectionProps {
  isMuted: boolean;
}

export default function LettersSection({ isMuted }: LettersSectionProps) {
  const [selectedLetter, setSelectedLetter] = useState<LetterItem>(LETTERS_DATA[0]);
  const [searchTerm, setSearchTerm] = useState('');

  // نطق الحرف والكلمة والمثال تلقائياً أو عند طلب الطفل
  const playLetterVoice = (item: LetterItem) => {
    if (!isMuted) {
      soundEffects.playSparkle();
    }
    speakText(item.voiceText);
  };

  const handleSelectLetter = (item: LetterItem) => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    setSelectedLetter(item);
    
    // نطق الحرف بمجرد نقره لجعل الواجهة غامرة تفاعلية ومرحة للأطفال
    speakText(item.voiceText);
  };

  const filteredLetters = LETTERS_DATA.filter(item => 
    item.letter.includes(searchTerm) || 
    item.word.includes(searchTerm)
  );

  return (
    <section className="py-2" id="letters-learning-section">
      
      {/* Intro Heading Card (Vibrant Palette style with round-40px and chunky borders) */}
      <div className="bg-rose-500 rounded-[40px] p-6 text-white shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative select-none border-4 border-rose-300">
        
        {/* Sparkle designs */}
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 transform -translate-x-12 translate-y-12 w-48 h-48 bg-pink-400/20 rounded-full blur-2xl"></div>

        <div className="relative z-10 text-right">
          <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-2 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 mb-3">
            <BookOpen className="w-3.5 h-3.5" /> قسم الحروف العربية الأول
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-2 font-sans">
            مغامرة الحروف التفاعلية 🎉
          </h2>
          <p className="text-rose-50 text-sm max-w-lg font-bold">
            اضغط على أي حرف لتشاهد النطق السليم والكلمات والصور المتحركة اللطيفة وتسمع اللفظ مباشرة!
          </p>
        </div>
        
        {/* Child Search Form */}
        <div className="w-full md:w-72 relative z-10">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث عن حرف أو كلمة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-full bg-white text-rose-800 font-extrabold placeholder-rose-300 border-4 border-rose-305 border-rose-300 focus:border-rose-400 focus:outline-none shadow-md text-right text-sm"
              dir="rtl"
            />
            <Search className="w-5 h-5 text-rose-400 absolute right-4 top-3.5 pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Active Featured Card Layout (Zoomed Detail Card) */}
      <div 
        className="bg-white rounded-[40px] p-6 sm:p-8 border-4 border-rose-400 shadow-xl mb-10 overflow-hidden relative transition-all duration-300 hover:shadow-2xl"
        id="active-word-card"
        dir="rtl"
      >
        {/* Decorative corner background */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-rose-50 rounded-full -z-0"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Big Letter Sphere (Right on Desktop) */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className={`w-40 h-40 sm:w-48 sm:h-48 rounded-[32px] flex items-center justify-center border-4 border-dashed ${selectedLetter.borderColor} bg-gradient-to-br from-white to-rose-50 shadow-inner transform rotate-2 hover:rotate-0 transition-all duration-300`}>
              <span className={`text-8xl font-black ${selectedLetter.textColor} animate-pulse select-none`}>
                {selectedLetter.letter}
              </span>
            </div>
            <p className="mt-4 text-xs font-mono font-bold text-slate-400">الحرف النشط الحالي</p>
          </div>

          {/* Interactive Word and Illustration (Center) */}
          <div className="md:col-span-5 text-right flex flex-col justify-center">
            
            {/* Word Banner */}
            <div className="flex items-center gap-3 mb-2 justify-start">
              <span className="text-3xl sm:text-4xl">✨</span>
              <h3 className={`text-4xl sm:text-5xl font-black tracking-tight ${selectedLetter.textColor}`}>
                {selectedLetter.word}
              </h3>
            </div>

            {/* Meaning illustrative sentence */}
            <p className="text-slate-800 font-bold text-base sm:text-lg mb-4 bg-slate-50 p-3 rounded-2xl border-2 border-dashed border-slate-200">
              {selectedLetter.exampleSentence}
            </p>

            {/* Voice player triggers with 3D shadow style */}
            <div className="flex flex-wrap gap-2.5">
              <button
                id="listen-letter-voice-btn"
                onClick={() => playLetterVoice(selectedLetter)}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-black text-sm sm:text-base cursor-pointer transform hover:scale-102 transition-all shadow-[0_4px_0_#9f1239] active:translate-y-1 active:shadow-none"
              >
                <Volume2 className="w-5 h-5" />
                <span>استمع إلى النطق 🔊</span>
              </button>
            </div>

          </div>

          {/* Cute fallback image/emoji vector (Left on Desktop) */}
          <div className="md:col-span-3 flex flex-col items-center justify-center">
            <div className="relative p-6 bg-rose-50/20 rounded-[40px] border-4 border-dashed border-rose-300 flex items-center justify-center w-full min-h-[160px] shadow-inner transform hover:scale-103 transition-transform">
              <span className="text-7xl sm:text-8xl animate-bounce select-none">
                {selectedLetter.image}
              </span>
              <div className="absolute bottom-2 bg-rose-100 text-rose-600 text-xs px-2.5 py-0.5 rounded-full font-bold border border-rose-200">
                صورة توضيحية
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Grid of Alphabet cards */}
      <div>
        <h4 className="text-xl font-black text-slate-800 mb-4 text-right">🎁 اختر حرفاً آخر لتتعلمه:</h4>
        
        {filteredLetters.length === 0 ? (
          <div className="bg-amber-50 rounded-[40px] p-8 border-4 border-amber-300 text-center text-slate-600 font-bold">
            <span className="text-4xl block mb-2">🔍</span>
            لا يوجد حروف باسم "{searchTerm}"، ابحث باسم آخر!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4" id="alphabet-grid">
            {filteredLetters.map((item) => {
              const isSelected = selectedLetter.id === item.id;
              return (
                <button
                  key={item.id}
                  id={`letter-card-${item.id}`}
                  onClick={() => handleSelectLetter(item)}
                  className={`w-full p-4 rounded-3xl border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-150 relative select-none transform hover:scale-105 ${
                    isSelected
                      ? 'bg-rose-500 border-rose-600 text-white shadow-[0_4px_0_#9f1239] -translate-y-1'
                      : `bg-white border-gray-200 text-slate-700 hover:bg-rose-50/20 hover:border-rose-300 shadow-sm active:translate-y-0.5`
                  }`}
                >
                  {/* Floating badge for active letter */}
                  {isSelected && (
                    <div className="absolute -top-2.5 -right-2.5 bg-yellow-400 text-white p-1 rounded-full text-xs shadow-md border border-white animate-bounce">
                      <Sparkles className="w-3 h-3 text-white fill-white" />
                    </div>
                  )}

                  {/* Gigantic Letter Display */}
                  <span className="text-5xl font-black mb-1">{item.letter}</span>
                  
                  {/* Tiny Word Display */}
                  <span className={`text-xs font-extrabold py-0.5 px-3 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.word}
                  </span>

                  {/* Mini thumbnail emoji */}
                  <span className="text-xl mt-1.5">{item.image}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

    </section>
  );
}
