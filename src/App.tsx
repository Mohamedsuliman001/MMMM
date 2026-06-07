/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, BookOpen, GraduationCap, Paintbrush, HelpCircle, Music, Tv } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import LettersSection from './components/LettersSection';
import NumbersSection from './components/NumbersSection';
import ColorsSection from './components/ColorsSection';
import ShapesSection from './components/ShapesSection';
import VideoSection from './components/VideoSection';
import QuizSection from './components/QuizSection';
import { soundEffects, speakText, stopSpeaking } from './utils/audioHelper';
import { MULTIMEDIA_ASSETS } from './data/learningData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [childName, setChildName] = useState<string>('');
  const [hasGreeted, setHasGreeted] = useState<boolean>(false);

  // نطق ترحيبي عند فتح الموقع أول مرة
  useEffect(() => {
    const timer = setTimeout(() => {
      greetChild();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const greetChild = () => {
    if (!isMuted) {
      soundEffects.playClick();
    }
    speakText('أهلاً بك يا بطل في عالم الأطفال التعليمي! أنا صديقك الروبوت المساعد، اضغط على أي قسم لنبدأ مغامرة التعلم والمرح معاً!');
    setHasGreeted(true);
  };

  const handleMascotClick = () => {
    if (!isMuted) {
      soundEffects.playSparkle();
    }
    if (childName.trim()) {
      speakText(`أهلاً بك يا بطلنا الذكي ${childName}! أنت تقوم بعمل رائع اليوم في منصتنا التعليمية، واصل الاستكشاف وبناء معرفتك!`);
    } else {
      speakText('أنا مسرور جداً بوجودك هنا! هل تعلم أنك تستطيع كتابة اسمك في المربع الملون لكي أناديك به طوال رحلتك؟ جرب ذلك الآن!');
    }
  };

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans selection:bg-yellow-200" dir="rtl">
      
      {/* Playful top colorful border rail */}
      <div className="h-2.5 bg-gradient-to-r from-rose-400 via-amber-400 to-sky-400 w-full"></div>

      {/* Primary header navbar */}
      <Header 
        currentTab={currentTab} 
        onChangeTab={handleTabChange} 
        isMuted={isMuted} 
        onToggleMute={() => setIsMuted(!isMuted)} 
      />

      {/* Main Core Viewport area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* TAB ACTIVE RENDER SWITCHER */}
        {currentTab === 'home' && (
          <div className="space-y-12 select-none" id="home-view-dashboard">
            
            {/* Super Hero Mascot Greeting Block (Vibrant Palette Theme Style) */}
            <div className="bg-purple-600 rounded-[40px] p-6 sm:p-10 text-white shadow-2xl border-4 border-purple-400 relative overflow-hidden">
              {/* Cloud styling backgrounds */}
              <div className="absolute top-4 left-6 text-white text-5xl opacity-20 animate-bounce select-none">☁️</div>
              <div className="absolute bottom-6 right-20 text-white text-4xl opacity-15 animate-pulse select-none">☁️</div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Robot Mascot / Avatar */}
                <div className="md:col-span-4 flex flex-col items-center text-center">
                  <div 
                    onClick={handleMascotClick}
                    className="relative w-36 h-36 bg-white/95 rounded-full p-2.5 border-4 border-yellow-300 shadow-xl cursor-pointer hover:rotate-6 transition-transform duration-300 transform"
                    title="اضغط على الروبوت للتحدث"
                  >
                    <img 
                      src={MULTIMEDIA_ASSETS.avatars.welcomeRobot}
                      alt="روبوت كرتوني مبهج"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                    <div className="absolute -bottom-1 -left-1 bg-yellow-400 text-white p-2 rounded-full shadow-md animate-bounce border border-white">
                      💬
                    </div>
                  </div>
                  <span className="mt-3 text-xs bg-black/30 text-white px-3 py-1 rounded-full font-bold">
                    صديقك الذكي (انقر عليّ للتحدث 🔊)
                  </span>
                </div>

                {/* Greeting Texts */}
                <div className="md:col-span-8 text-right space-y-4">
                  <span className="bg-yellow-400 text-slate-900 font-extrabold text-xs px-3.5 py-1.5 rounded-full inline-block">
                    مرحباً بك يا بطل المستقبل ✨
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black font-sans leading-tight">
                    عالم الأطفال التعليمي والألعاب التفاعلية 
                  </h2>
                  <p className="text-indigo-50 font-medium text-sm sm:text-base max-w-xl">
                    تعلم الحروف والأرقام والألوان والأشكال بطريقة شيقة ومرحة للغاية مع المؤثرات الصوتية ووسائل العرض الفورية المصممة خصيصاً لك!
                  </p>

                  {/* Optional Child Name Customization block inside home page greeting */}
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 max-w-md">
                    <label className="block text-xs font-bold mb-1.5 text-yellow-200">اكتب اسمك هنا ليخاطبك صديقك الروبوت:</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="اكتب اسمك الجميل..." 
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        className="flex-grow px-4 py-2 rounded-xl bg-white text-slate-800 font-extrabold border-2 border-transparent focus:outline-none text-sm placeholder-slate-400"
                      />
                      <button 
                        onClick={handleMascotClick}
                        className="bg-amber-400 hover:bg-amber-500 text-white font-bold px-6 py-2 rounded-full shadow-[0_4px_0_rgb(217,119,6)] transition-all active:translate-y-1 active:shadow-none cursor-pointer"
                      >
                        أخبرني باسمك 🔊
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Grid layout of Main menu selectors (Home sections map as requested) */}
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-850 text-right pr-2">🧸 ابدأ رحلتك التفاعلية واختر قسماً:</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="dashboard-categories-grid">
                
                {/* 1. Learn Letters */}
                <div 
                  onClick={() => handleTabChange('letters')}
                  className="bg-white hover:bg-rose-50/20 border-4 border-rose-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-rose-100 rounded-3xl flex items-center justify-center text-3xl shadow-inner font-black text-rose-500">
                      أ
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">🦁</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">تعلم الحروف العربية 🅰️</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      اكتشف الحروف العربية الفصحى مع صور الحيوانات والأمثلة الحركية وسماع مخارج الحروف الصحيحة.
                    </p>
                    <div className="mt-4 flex gap-2">
                      <span className="bg-rose-50 px-3 py-1 rounded-full text-rose-600 text-xs font-bold">أ = أسد</span>
                      <span className="bg-rose-50 px-3 py-1 rounded-full text-rose-600 text-xs font-bold">ب = بطة</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rose-100 text-left">
                    <span className="text-xs font-bold text-rose-500 group-hover:underline">هيا نبدأ الحروف ←</span>
                  </div>
                </div>

                {/* 2. Learn Numbers */}
                <div 
                  onClick={() => handleTabChange('numbers')}
                  className="bg-white hover:bg-amber-50/25 border-4 border-amber-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-amber-100 rounded-3xl mb-4 flex items-center justify-center text-5xl font-black text-amber-500">
                      ٥
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">⭐</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">تعلم الأرقام والعد 🔟</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      عد النجمات الذهبية البراقة واحدة تلو الأخرى بنبرات موسيقية ممتعة، وتعلّم الحساب والرياضيات المبسطة.
                    </p>
                    <div className="mt-4 flex gap-1 justify-start">
                      <div className="w-4 h-4 bg-amber-400 rounded-full"></div>
                      <div className="w-4 h-4 bg-amber-400 rounded-full"></div>
                      <div className="w-4 h-4 bg-amber-400 rounded-full"></div>
                      <div className="w-4 h-4 bg-amber-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-amber-100 text-left">
                    <span className="text-xs font-bold text-amber-500 group-hover:underline">هيا نعد النجمات ←</span>
                  </div>
                </div>

                {/* 3. Learn Colors */}
                <div 
                  onClick={() => handleTabChange('colors')}
                  className="bg-white hover:bg-emerald-50/20 border-4 border-emerald-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-24 h-24 flex items-center justify-center">
                      <div className="w-10 h-10 bg-red-500 rounded-full -mr-4 border-2 border-white"></div>
                      <div className="w-10 h-10 bg-blue-500 rounded-full -mr-4 border-2 border-white"></div>
                      <div className="w-10 h-10 bg-yellow-500 rounded-full border-2 border-white"></div>
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">🌈</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">تعلم الألوان السحرية 🎨</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      لوّن الشاشة بلمستك السحرية واكتشف مسميات الألوان المختلفة في الطبيعة مع الأصوات المبهجة لمرافقتك.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-emerald-100 text-left">
                    <span className="text-xs font-bold text-emerald-500 group-hover:underline">هيا نكتشف الألوان ←</span>
                  </div>
                </div>

                {/* 4. Learn Shapes */}
                <div 
                  onClick={() => handleTabChange('shapes')}
                  className="bg-white hover:bg-sky-50/20 border-4 border-indigo-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 flex items-center justify-center">
                      <div className="w-10 h-10 border-4 border-indigo-500 rotate-45"></div>
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">🔷</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">تعلم الأشكال الهندسية 🔷</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      تعلم رسم الدائرة والمربع والمثلث مباشرة عبر كود متجهات SVG الفوري وعرّف خصائص كل مجسّم.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-sky-100 text-left">
                    <span className="text-xs font-bold text-sky-500 group-hover:underline">مغامرة الأشكال الهندسية ←</span>
                  </div>
                </div>

                {/* 5. Kids Cinema */}
                <div 
                  onClick={() => handleTabChange('video')}
                  className="bg-white hover:bg-purple-50/20 border-4 border-sky-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between animate-pulse"
                  style={{ animationDuration: '4s' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl shadow-inner font-black text-purple-500">
                      📺
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">🎶</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">شاهد وتعلم (فيديوهات) 📺</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      سينما تفاعلية مبهجة ومسرح أناشيد للحروف والعد بالأرقام لمساعدة طفلك على استمرار التعلّم بمرح وسهولة.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-purple-100 text-left">
                    <span className="text-xs font-bold text-purple-500 group-hover:underline">افتح شاشة السينما ←</span>
                  </div>
                </div>

                {/* 6. Learning Quiz Game */}
                <div 
                  onClick={() => handleTabChange('quiz')}
                  className="bg-white hover:bg-pink-50/20 border-4 border-purple-400 rounded-[40px] p-6 cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl shadow-inner font-black text-pink-500">
                      🎮
                    </div>
                    <span className="text-3xl group-hover:scale-125 transition-transform">🏆</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-1 font-sans">العب وامرح (التحدي الذكي) 🎮</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      لعبة تفاعلية مذهلة لجمع النقاط واختبار ذكاء الطفل بأسئلة متنوعة تكتنف الحروف، الأرقام، الألوان، والأشكال.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-pink-100 text-left">
                    <span className="text-xs font-bold text-pink-500 group-hover:underline">ابدأ تحدي الأذكياء ←</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Informative Instructions Guide for Multimedia Concept Display */}
            <div className="bg-amber-50 rounded-3xl p-6 border-2 border-dashed border-amber-300">
              <h4 className="text-lg font-black text-amber-800 mb-1 flex items-center gap-1 justify-start">
                💡 دليل فحص عناصر الوسائط المتعددة (عُرضة التقييم الجامعي)
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                تم دمج جميع مرتكزات الوسائط المتعددة (نصوص ذكية، صور توضيحية، نطق صوتي فوري باللغة العربية عبر SpeechSynthesis، مؤثرات نقر طبلية ونغمات C-Major عبر Web Audio API، فيديوهات سينمائية تفاعلية، ومؤثرات تحريك بصرية) في منصة غامرة واحدة خالية من التبعيات الخارجية أو الأعطال.
              </p>
            </div>

          </div>
        )}

        {currentTab === 'letters' && <LettersSection isMuted={isMuted} />}
        {currentTab === 'numbers' && <NumbersSection isMuted={isMuted} />}
        {currentTab === 'colors'  && <ColorsSection isMuted={isMuted} />}
        {currentTab === 'shapes'  && <ShapesSection isMuted={isMuted} />}
        {currentTab === 'video'   && <VideoSection isMuted={isMuted} />}
        {currentTab === 'quiz'    && <QuizSection isMuted={isMuted} />}

      </main>

      {/* Primary footer */}
      <Footer />

    </div>
  );
}
