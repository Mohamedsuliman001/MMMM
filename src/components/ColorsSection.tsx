/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Volume2, Sparkles, Paintbrush, Heart } from 'lucide-react';
import { COLORS_DATA } from '../data/learningData';
import { ColorItem } from '../types';
import { speakText, soundEffects } from '../utils/audioHelper';

interface ColorsSectionProps {
  isMuted: boolean;
}

export default function ColorsSection({ isMuted }: ColorsSectionProps) {
  const [selectedColor, setSelectedColor] = useState<ColorItem>(COLORS_DATA[0]);

  const handleSelectColor = (item: ColorItem) => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    setSelectedColor(item);
    
    // نطق فوري للون ومعلوماته للأطفال
    speakText(item.voiceText);
  };

  const playVoice = (item: ColorItem) => {
    if (!isMuted) {
      soundEffects.playSparkle();
    }
    speakText(item.voiceText);
  };

  return (
    <section className="py-2" id="colors-learning-section" dir="rtl">
      
      {/* Introduction Card */}
      <div className="bg-emerald-500 rounded-[40px] p-6 text-white shadow-xl mb-8 relative select-none border-4 border-emerald-300">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10 text-right">
          <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase inline-flex items-center gap-1.5 mb-2">
            <Paintbrush className="w-3.5 h-3.5" /> قسم الألوان والأطياف المبهجة
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-2 font-sans">
            منشور الألوان السحري 🌈
          </h2>
          <p className="text-emerald-50 text-sm max-w-xl font-bold">
            اختر لوناً سحرياً من الدوائر أدناه لتلوين الشاشة الكبيرة، واكتشف اسم اللون واستمع لنطقه بصوت عذب فوري!
          </p>
        </div>
      </div>

      {/* Dynamic Background Preview Area */}
      <div 
        className="rounded-[40px] p-6 sm:p-10 border-4 border-slate-350 border-slate-300 shadow-xl mb-8 transition-colors duration-500 relative overflow-hidden"
        style={{ backgroundColor: selectedColor.hex }}
        id="color-canvas-preview"
      >
        {/* Playful glassmorphism text plate inside the color sandbox */}
        <div className="bg-white/95 backdrop-blur-md rounded-[32px] p-6 md:p-8 max-w-2xl mx-auto border-4 border-white shadow-2xl relative z-10 text-center select-none transform hover:scale-102 transition-transform duration-300">
          
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-4xl animate-bounce">{selectedColor.emoji}</span>
            <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">
              الاسم باللغة العربية
            </span>
            <span className="text-4xl animate-bounce">{selectedColor.emoji}</span>
          </div>

          {/* Huge Color Name Statement */}
          <h3 className="text-5xl sm:text-7xl font-sans font-black text-slate-800 mb-4 tracking-tight drop-shadow-sm">
            {selectedColor.name}
          </h3>

          <p className="text-slate-600 font-bold text-base sm:text-lg mb-4 leading-relaxed max-w-md mx-auto">
            {selectedColor.voiceText}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Primary auditory listen with flat 3D effects */}
            <button
              id="speak-color-voice-btn"
              onClick={() => playVoice(selectedColor)}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-800 text-white hover:bg-slate-900 font-bold text-sm sm:text-base cursor-pointer transform hover:scale-102 transition-all shadow-[0_4px_0_#0f172a] active:translate-y-1 active:shadow-none"
            >
              <Volume2 className="w-5 h-5 animate-pulse" />
              <span>استمع إلى النطق والدرس 🔊</span>
            </button>

            {/* Quick description indicator */}
            <div className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-4 py-2 bg-slate-100 rounded-xl border border-slate-200">
              كود اللون: {selectedColor.hex}
            </div>

          </div>

          {/* Cute bouncing objects showing elements representing the color */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap justify-center items-center gap-4">
            <span className="text-sm font-black text-slate-500">أشياء {selectedColor.name}ة في الطبيعة:</span>
            <div className="flex items-center gap-2">
              <span className="text-3xl animate-bounce" style={{ animationDelay: '0.1s' }}>{selectedColor.emoji}</span>
              <span className="text-sm font-extrabold text-slate-800 bg-slate-50 border border-slate-200 px-3 py-2 rounded-full shadow-sm">
                {selectedColor.exampleObject}
              </span>
            </div>
          </div>

        </div>

        {/* Artistic floating decorative items in the color background */}
        <div className="absolute top-4 left-6 text-white text-4xl opacity-50 select-none animate-pulse">✨</div>
        <div className="absolute bottom-4 right-10 text-white text-4xl opacity-50 select-none animate-pulse">🎈</div>
        <div className="absolute top-1/2 right-4 text-white text-3xl opacity-30 select-none animate-bounce">🎨</div>
        <div className="absolute bottom-8 left-12 text-white text-2xl opacity-40 select-none animate-bounce">🍎</div>

      </div>

      {/* Swatches selector */}
      <div>
        <h4 className="text-xl font-black text-slate-800 mb-4 text-right">🎁 اضغط على الباليتة لتلوين الخلفية الفنية:</h4>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-5" id="color-swatches-grid">
          {COLORS_DATA.map((item) => {
            const isSelected = selectedColor.id === item.id;
            return (
              <button
                key={item.id}
                id={`color-swatch-${item.id}`}
                onClick={() => handleSelectColor(item)}
                className={`w-full p-4 rounded-[32px] border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-150 relative select-none bg-white transform hover:scale-105 ${
                  isSelected
                    ? 'border-slate-800 shadow-[0_4px_0_#1e293b] text-slate-900 -translate-y-1'
                    : 'border-slate-200 hover:border-slate-355 hover:border-slate-400 shadow-md text-slate-705'
                }`}
              >
                
                {/* Physical colored pill */}
                <div 
                  className="w-16 h-16 rounded-full shadow-inner mb-3 border-2 border-white transition-all transform"
                  style={{ backgroundColor: item.hex }}
                >
                  {/* Floating selected mark */}
                  {isSelected && (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold drop-shadow-md text-lg">
                      ✓
                    </div>
                  )}
                </div>

                <span className="text-base font-black text-slate-700">{item.name}</span>
                <span className="text-xs font-extrabold text-slate-400">{item.emoji}</span>

              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
}
