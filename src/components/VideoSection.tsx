/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play, Tv, Sparkles, Youtube, Info, Volume2 } from 'lucide-react';
import { MULTIMEDIA_ASSETS } from '../data/learningData';
import { soundEffects, speakText } from '../utils/audioHelper';

interface VideoSectionProps {
  isMuted: boolean;
}

export default function VideoSection({ isMuted }: VideoSectionProps) {
  const [activeVideo, setActiveVideo] = useState<'letters' | 'numbers'>('letters');
  const [tvPower, setTvPower] = useState(true);

  const videoUrls = {
    letters: MULTIMEDIA_ASSETS.videoTutorials.arabicLetters,
    numbers: MULTIMEDIA_ASSETS.videoTutorials.numbersSong,
  };

  const handleChannelSwitch = (channel: 'letters' | 'numbers') => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    setActiveVideo(channel);
    if (channel === 'letters') {
      speakText('قناة الحروف العربية.. شاهد وتعلم');
    } else {
      speakText('قناة الأرقام والعد.. شاهد واستمتع بالأنشودة');
    }
  };

  const handlePowerToggle = () => {
    if (!isMuted) {
      soundEffects.playClick();
    }
    setTvPower(!tvPower);
  };

  return (
    <section className="py-2" id="video-learning-section" dir="rtl">
      
      {/* Visual Header */}
      <div className="bg-purple-600 rounded-[40px] p-6 text-white shadow-xl mb-8 relative select-none border-4 border-purple-300">
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="relative z-10 text-right">
          <span className="bg-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase inline-flex items-center gap-1.5 mb-2">
            📺 سينما الأطفال المرئية
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-1 font-sans">
            شاهد وتعلم 📺
          </h2>
          <p className="text-purple-50 text-sm max-w-xl font-bold">
            مجموعة مختارة من أفضل الأناشيد والفيديوهات التعليمية اللطيفة لترسيخ نطق الحروف الأبجدية والعد بالأرقام!
          </p>
        </div>
      </div>

      {/* Main Retro Kids TV Simulator Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
        
        {/* The Retro TV Screen View (Takes 8 cols) */}
        <div className="lg:col-span-8 bg-slate-800 rounded-[40px] p-4 sm:p-6 border-8 border-yellow-300 shadow-2xl relative flex flex-col justify-start">
          
          {/* TV Top Antennas */}
          <div className="hidden sm:flex absolute -top-8 left-1/2 transform -translate-x-1/2 justify-center items-center gap-6 z-0">
            <div className="w-2 h-10 bg-yellow-300 transform -rotate-12 origin-bottom rounded-full"></div>
            <div className="w-2 h-10 bg-yellow-300 transform rotate-12 origin-bottom rounded-full"></div>
          </div>

          {/* Screen Content Window */}
          <div className="relative w-full aspect-video rounded-2xl bg-black overflow-hidden shadow-inner border-4 border-slate-900 z-10">
            {tvPower ? (
              <iframe
                id="education-video-iframe"
                key={activeVideo}
                className="w-full h-full"
                src={videoUrls[activeVideo]}
                title="Kids Educational Video Lesson"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-950 select-none">
                <Tv className="w-16 h-16 text-slate-700 mb-2 animate-pulse" />
                <span className="font-black text-lg">التلفاز مغلق الآن 😴</span>
                <span className="text-xs text-slate-600 mt-1">اضغط على زر تشغيل التلفاز لتشغيله</span>
              </div>
            )}
          </div>

          {/* Screen Bottom TV bar */}
          <div className="flex items-center justify-between mt-4 px-2 text-slate-300 z-10 select-none text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${tvPower ? 'bg-green-500 animate-ping' : 'bg-red-500'}`}></span>
              <span>حالة البث: {tvPower ? 'قناة نشطة 🔴' : 'مغلق'}</span>
            </div>
            <div>
              💡 وضع ملء الشاشة مدعوم بداخل مشغل الفيديو!
            </div>
          </div>

        </div>

        {/* The TV Control Console (Takes 4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-[40px] p-6 border-4 border-purple-300 shadow-xl flex flex-col justify-between select-none">
          
          <div>
            <h4 className="text-xl font-black text-slate-800 mb-2 text-right flex items-center gap-2 justify-start font-sans">
              <span>🎛️</span> لوحة تحكم السينما
            </h4>
            <p className="text-sm text-slate-500 font-bold mb-6 text-right">
              اضغط على الأزرار لتغيير القناة التعليمية المفضلة لديك أو كتم وإطفاء شاشة التلفاز التفاعلية.
            </p>

            {/* Dials & Buttons Wrapper */}
            <div className="flex flex-col gap-5">
              
              {/* Power Key Toggle with 3D animation */}
              <button
                id="tv-power-btn"
                onClick={handlePowerToggle}
                className={`w-full py-4 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border-4 cursor-pointer transition-all transform active:translate-y-1 active:shadow-none ${
                  tvPower 
                    ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-600 shadow-[0_4px_0_#9f1239]' 
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-[0_4px_0_#047857]'
                }`}
              >
                <span>🔴</span>
                {tvPower ? 'إطفاء شاشة التلفاز' : 'تشغيل التلفاز الآن'}
              </button>

              <hr className="border-2 border-dashed border-gray-100 my-1" />

              {/* Channels List */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-400 text-right">اختر محطة البث:</span>
                
                {/* Channel 1 */}
                <button
                  id="video-chan-letters-btn"
                  disabled={!tvPower}
                  onClick={() => handleChannelSwitch('letters')}
                  className={`w-full py-3.5 px-4 rounded-2xl text-right font-black text-xs sm:text-sm flex items-center justify-between border-4 transition-all cursor-pointer transform ${
                    !tvPower 
                      ? 'opacity-50 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400 shadow-none' 
                      : activeVideo === 'letters'
                        ? 'bg-purple-100 text-purple-800 border-purple-400 shadow-[0_4px_0_#7e22ce] active:translate-y-1 active:shadow-none scale-102'
                        : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300 shadow-[0_4px_0_#94a3b8] active:translate-y-1 active:shadow-none'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🅰️</span>
                    <span>قناة أنشودة الحروف الهجائية</span>
                  </div>
                  <span className="text-[10px] bg-purple-500 text-white px-2 py-0.5 rounded-full">القناة الأولى</span>
                </button>

                {/* Channel 2 */}
                <button
                  id="video-chan-numbers-btn"
                  disabled={!tvPower}
                  onClick={() => handleChannelSwitch('numbers')}
                  className={`w-full py-3.5 px-4 rounded-2xl text-right font-black text-xs sm:text-sm flex items-center justify-between border-4 transition-all cursor-pointer transform ${
                    !tvPower 
                      ? 'opacity-50 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400 shadow-none' 
                      : activeVideo === 'numbers'
                        ? 'bg-purple-100 text-purple-800 border-purple-400 shadow-[0_4px_0_#7e22ce] active:translate-y-1 active:shadow-none scale-102'
                        : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300 shadow-[0_4px_0_#94a3b8] active:translate-y-1 active:shadow-none'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🔟</span>
                    <span>أنشودة الأرقام والعد الجميل</span>
                  </div>
                  <span className="text-[10px] bg-purple-500 text-white px-2 py-0.5 rounded-full">القناة الثانية</span>
                </button>

              </div>

            </div>
          </div>

          {/* Educational notice */}
          <div className="mt-8 bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 text-right">
            <h5 className="text-xs font-black text-amber-700 mb-1 flex items-center gap-1 justify-start">
              <Info className="w-3.5 h-3.5" /> تنبيه وسائط متعددة للجامعة:
            </h5>
            <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
              لتسهيل تبديل الوسائط في فيجوال ستوديو كود، يمكنك تغيير روابط الفيديوهات مباشرة من داخل ملف البيانات المركزي <code className="bg-white px-1 block mt-1 py-0.5 rounded text-rose-600 font-mono text-center border">src/data/learningData.ts</code> دون العبث بصياغة الكود الهيكلي.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
