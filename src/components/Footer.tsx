/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Stars } from 'lucide-react';

export default function Footer() {
  const year = 2026; // Match system year
  
  return (
    <footer className="bg-white border-t-8 border-sky-305 border-sky-300 py-10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Playful Floating Visual Accents */}
        <div className="flex items-center justify-center gap-1.5 text-pink-500 mb-4 animate-bounce">
          <span className="text-xl">✨</span>
          <Stars className="w-5 h-5" />
          <span className="text-xl">✨</span>
        </div>

        {/* Core Project Label */}
        <h3 className="text-xl sm:text-2xl font-black font-sans text-sky-600 mb-2">
          عالم الأطفال التعليمي - Kids Learning World
        </h3>
        
        {/* Mandated Arabic Attribution */}
        <p className="text-base sm:text-lg font-bold text-slate-800 bg-yellow-100 w-fit mx-auto px-6 py-2 rounded-full border-4 border-yellow-300 mb-4 shadow-sm">
          🎓 مشروع مادة الوسائط المتعددة
        </p>

        {/* Interactive Description */}
        <p className="max-w-md mx-auto text-sm text-slate-500 leading-relaxed font-semibold mb-6">
          تم تصميم هذه المنصة التعليمية الجميلة بأعلى مقاييس الجمال والبساطة لتناسب الأطفال في السنين الأولى من التعليم الذكي.
        </p>

        {/* Bottom copyright & styling */}
        <div className="text-xs text-slate-400 font-mono border-t-4 border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {year} عالم الأطفال التعليمي • جميع الحقوق محفوظة</p>
          <p className="flex items-center gap-1">
            صُنع بحب وعناية فائقة للأطفال <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
          </p>
        </div>

      </div>
    </footer>
  );
}
