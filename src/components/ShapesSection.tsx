/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Volume2, Sparkles, HelpCircle } from 'lucide-react';
import { SHAPES_DATA } from '../data/learningData';
import { ShapeItem } from '../types';
import { speakText, soundEffects } from '../utils/audioHelper';

interface ShapesSectionProps {
  isMuted: boolean;
}

export default function ShapesSection({ isMuted }: ShapesSectionProps) {
  const [selectedShape, setSelectedShape] = useState<ShapeItem>(SHAPES_DATA[0]);
  const [animateTrigger, setAnimateTrigger] = useState(false);

  const handleSelectShape = (item: ShapeItem) => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    setSelectedShape(item);
    setAnimateTrigger(true);
    setTimeout(() => setAnimateTrigger(false), 800);
    
    // نطق فوري لوصف الشكل
    speakText(`${item.name}.. ${item.description}`);
  };

  const playVoice = (item: ShapeItem) => {
    if (!isMuted) {
      soundEffects.playSparkle();
    }
    speakText(`${item.name}.. ${item.description}`);
  };

  // دالة مخصصة لرسم الأشكال الهندسية النظيفة بواسطة المتجهات SVG مباشرة لمنع تنزيل أصول خارجية
  const renderShapeSVG = (type: string, strokeColor: string, fillColor: string, animate: boolean) => {
    const animationClass = animate ? 'animate-bounce' : 'hover:scale-105';
    
    switch (type) {
      case 'circle':
        return (
          <svg className={`w-32 h-32 transition-transform duration-500 ${animationClass}`} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill={fillColor} stroke={strokeColor} strokeWidth="6" />
          </svg>
        );
      case 'square':
        return (
          <svg className={`w-32 h-32 transition-transform duration-500 ${animationClass}`} viewBox="0 0 100 100">
            <rect x="15" y="15" width="70" height="70" rx="10" fill={fillColor} stroke={strokeColor} strokeWidth="6" />
          </svg>
        );
      case 'triangle':
        return (
          <svg className={`w-32 h-32 transition-transform duration-500 ${animationClass}`} viewBox="0 0 100 100">
            <polygon points="50,15 15,80 85,80" fill={fillColor} stroke={strokeColor} strokeWidth="6" strokeLinejoin="round" />
          </svg>
        );
      case 'rectangle':
        return (
          <svg className={`w-32 h-32 transition-transform duration-500 ${animationClass}`} viewBox="0 0 120 100">
            <rect x="10" y="25" width="100" height="50" rx="8" fill={fillColor} stroke={strokeColor} strokeWidth="6" />
          </svg>
        );
      case 'star':
        return (
          <svg className={`w-32 h-32 transition-transform duration-500 ${animationClass}`} viewBox="0 0 100 100">
            <polygon points="50,10 63,38 93,38 69,56 78,86 50,68 22,86 31,56 7,38 37,38" fill={fillColor} stroke={strokeColor} strokeWidth="6" strokeLinejoin="round" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-2" id="shapes-learning-section" dir="rtl">
      
      {/* Overview Intro Banner */}
      <div className="bg-sky-450 bg-sky-400 rounded-[40px] p-6 text-white shadow-xl mb-8 relative select-none border-4 border-sky-200">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10 text-right">
          <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase inline-flex items-center gap-1.5 mb-2">
            🔷 قسم الأشكال الهندسية الأولى للأطفال
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-2 font-sans">
            أصدقاؤنا الأشكال الهندسية 🔷
          </h2>
          <p className="text-sky-50 text-sm max-w-xl font-bold">
            كل ما حولنا له شكل جميل! اضغط على أي شكل لرسمه بواسطة الكود ومطالعة خصائصه وسماع الشرح التوضيحي باللغة العربية الفصحى!
          </p>
        </div>
      </div>

      {/* Featured Shape Interactive Playground */}
      <div className="bg-white rounded-[40px] p-6 sm:p-8 border-4 border-sky-300 shadow-xl mb-8 relative hover:shadow-2xl transition-all duration-300">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left: Interactive Vector canvas rendering the SVG */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            
            <div className={`w-48 h-48 sm:w-56 sm:h-56 bg-sky-50 rounded-[32px] flex items-center justify-center border-4 border-dashed border-sky-200 shadow-inner relative overflow-hidden`}>
              
              {/* Dynamic rendering */}
              {renderShapeSVG(
                selectedShape.svgType,
                selectedShape.hexColor || '#0284C7',
                '#E0F2FE', // sky-100
                animateTrigger
              )}

              {/* Guide floating instructions */}
              <div className="absolute bottom-2 text-[10px] font-bold text-sky-500 bg-white/80 px-2 py-0.5 rounded-full">
                كود رسم متجهات SVG الفوري
              </div>
            </div>

            <p className="mt-4 text-xs font-mono font-bold text-slate-400">انقر على الشكل لجعله يقفز!</p>
          </div>

          {/* Right: Description & Audio controls */}
          <div className="md:col-span-8">
            <div className="text-right">
              
              <div className="flex items-center gap-2 mb-3">
                <span className="text-4xl animate-bounce">💎</span>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-800">
                  {selectedShape.name}
                </h3>
              </div>

              {/* Simplification descriptions */}
              <div className="bg-sky-50/50 rounded-2xl p-4 border-2 border-dashed border-sky-200 mb-5 text-right">
                <h5 className="text-sm font-black text-sky-600 mb-1">وصف للأطفال:</h5>
                <p className="text-slate-800 font-extrabold text-base sm:text-lg leading-relaxed">
                  {selectedShape.description}
                </p>
              </div>

              {/* Action buttons with 3D shadow layout */}
              <div className="flex flex-wrap gap-3">
                <button
                  id="speak-shape-voice-btn"
                  onClick={() => playVoice(selectedShape)}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm sm:text-base cursor-pointer transform hover:scale-102 transition-all shadow-[0_4px_0_#0369a1] active:translate-y-1 active:shadow-none"
                >
                  <Volume2 className="w-5 h-5 animate-pulse" />
                  <span>استمع لـ شكل الـ {selectedShape.name} 🔊</span>
                </button>

                <button
                  onClick={() => {
                    if (!isMuted) soundEffects.playSparkle();
                    setAnimateTrigger(true);
                    setTimeout(() => setAnimateTrigger(false), 800);
                  }}
                  className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer border-2 border-slate-300 hover:scale-102 transition-all active:translate-y-0.5"
                >
                  تفعيل حركة الأشكال 💫
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Grid selector */}
      <div>
        <h4 className="text-xl font-black text-slate-800 mb-4 text-right">🎁 اضغط على أي هندسة لاستدعائها مباشرة:</h4>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4" id="shapes-grid">
          {SHAPES_DATA.map((item) => {
            const isSelected = selectedShape.id === item.id;
            return (
              <button
                key={item.id}
                id={`shape-card-${item.id}`}
                onClick={() => handleSelectShape(item)}
                className={`p-4 rounded-3xl border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-150 relative select-none transform hover:scale-105 ${
                  isSelected
                    ? 'bg-sky-500 border-sky-600 text-white shadow-[0_4px_0_#0369a1] -translate-y-1'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300 shadow-sm active:translate-y-0.5'
                }`}
              >
                {/* Embedded SVG icon */}
                <div className="w-20 h-20 flex items-center justify-center bg-white/80 rounded-2xl mb-3 shadow-inner">
                  {renderShapeSVG(
                    item.svgType,
                    item.color || '#0284C7',
                    isSelected ? '#E0F2FE' : '#F8FAFC',
                    false
                  )}
                </div>

                <span className="text-base font-black">{item.name}</span>
                <span className="text-[10px] opacity-70">اضغط للمطالعة</span>

              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
}
