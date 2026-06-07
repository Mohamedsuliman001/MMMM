/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Music, HelpCircle, GraduationCap } from 'lucide-react';
import { soundEffects, stopSpeaking } from '../utils/audioHelper';

interface HeaderProps {
  currentTab: string;
  onChangeTab: (tabId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export default function Header({ currentTab, onChangeTab, isMuted, onToggleMute }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'الرئيسية', icon: Sparkles, activeBg: 'bg-amber-400 text-white border-transparent shadow-[0_4px_0_#d97706] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-amber-500' },
    { id: 'letters', label: 'تعلم الحروف', icon: BookOpen, activeBg: 'bg-rose-500 text-white border-transparent shadow-[0_4px_0_#be123c] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-rose-500' },
    { id: 'numbers', label: 'تعلم الأرقام', icon: GraduationCap, activeBg: 'bg-amber-500 text-white border-transparent shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-amber-600' },
    { id: 'colors', label: 'تعلم الألوان', icon: Sparkles, activeBg: 'bg-emerald-500 text-white border-transparent shadow-[0_4px_0_#047857] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-emerald-500' },
    { id: 'shapes', label: 'تعلم الأشكال', icon: GraduationCap, activeBg: 'bg-sky-500 text-white border-transparent shadow-[0_4px_0_#0369a1] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-sky-500' },
    { id: 'video', label: 'شاهد وتعلم', icon: Music, activeBg: 'bg-purple-500 text-white border-transparent shadow-[0_4px_0_#6b21a8] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-purple-500' },
    { id: 'quiz', label: 'العب وامرح', icon: HelpCircle, activeBg: 'bg-pink-500 text-white border-transparent shadow-[0_4px_0_#be185d] active:translate-y-1 active:shadow-none', hoverText: 'hover:text-pink-500' },
  ];

  const handleTabClick = (tabId: string) => {
    if (!isMuted) {
      soundEffects.playBubble();
    }
    stopSpeaking();
    onChangeTab(tabId);
    setMenuOpen(false);
  };

  const handleMuteClick = () => {
    onToggleMute();
    if (isMuted) {
      soundEffects.playClick();
    } else {
      stopSpeaking();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full min-h-20 bg-white border-b-8 border-yellow-300 flex items-center justify-between px-4 sm:px-8 py-3 shadow-lg shrink-0 relative transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between flex-wrap gap-4">
          
          {/* Logo / Title Block (Vibrant Palette Theme Style) */}
          <div 
            onClick={() => handleTabClick('home')} 
            className="flex items-center gap-4 cursor-pointer group select-none"
            id="app-logo-block"
          >
            <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white text-2xl shadow-inner transform group-hover:rotate-12 transition-transform duration-300">
              ★
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-sky-600 tracking-tight font-sans">
                عالم الأطفال التعليمي
              </h1>
              <p className="text-xs text-gray-500 font-bold hidden sm:block">
                متعة التعلم التفاعلي • مشروع مادة الوسائط المتعددة
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-4" id="desktop-nav">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-150 cursor-pointer select-none border-2 ${
                    isActive
                      ? `${item.activeBg} scale-102`
                      : `bg-white border-gray-200 text-gray-700 ${item.hoverText} hover:bg-gray-50 active:translate-y-0.5`
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Controls Panel (Mute Toggle & Mobile Menu Toggle) */}
          <div className="flex items-center gap-3">
            
            {/* Playful Sound Effects Switcher */}
            <button
              id="sound-control-btn"
              onClick={handleMuteClick}
              className={`flex items-center justify-center p-3 rounded-full cursor-pointer transition-all duration-150 border-2 select-none active:scale-95 ${
                isMuted
                  ? 'bg-red-100 text-red-500 border-red-200 hover:bg-red-200'
                  : 'bg-green-100 text-green-600 border-green-200 hover:bg-green-200'
              }`}
              title={isMuted ? 'تفعيل الصوت' : 'كتم الصوت'}
            >
              {isMuted ? <VolumeX className="w-5 h-5 animate-pulse" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {/* Mobile menu button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden flex items-center justify-center p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all cursor-pointer border border-gray-200"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Responsive Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-white border-t-2 border-gray-100 shadow-inner px-4 py-3 pb-4 flex flex-col gap-2 transition-all duration-300">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-btn-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 text-right ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500/10 via-pink-400/10 to-amber-400/10 text-indigo-600 border-r-4 border-indigo-500'
                    : 'text-gray-750 text-gray-750 hover:bg-gray-50 border-r-4 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-indigo-500' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <span className="text-xs bg-indigo-150 bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">نشط</span>}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
