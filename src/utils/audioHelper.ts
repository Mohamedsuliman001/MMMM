/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// تحقق من دعم متصفح المستخدم لقرصنة الأصوات
const hasAudioContext = typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext);
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (!hasAudioContext) return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * تشغيل نغمة مخصصة باستخدام Web Audio API (توليد داخلي نقي وسريع)
 */
export function playSynthesizedBeep(frequency: number, duration: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'sine', volume: number = 0.1) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    // تدرج سريع لخفض الصوت لتجنب حدوث كليك (فرقعة) مفاجئ
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn('Web Audio Playback issue:', e);
  }
}

/**
 * مؤثرات صوتية أساسية للنظام (Sound Effects Web Audio Synths)
 */
export const soundEffects = {
  // صوت نقرة عادية مبهجة للأزرار
  playClick: () => {
    playSynthesizedBeep(440, 0.15, 'sine', 0.15); // Note A4
  },
  
  // صوت نقرة ممتازة وفقاعات تفاعلية
  playBubble: () => {
    playSynthesizedBeep(880, 0.1, 'sine', 0.2); 
    setTimeout(() => {
      playSynthesizedBeep(1200, 0.12, 'sine', 0.15);
    }, 60);
  },

  // صوت نجاح مبهر ومكافأة (أوتار موسيقية متصاعدة)
  playSuccess: () => {
    const now = 0;
    // نغمة C Major تفاعلية تصاعدية
    playSynthesizedBeep(523.25, 0.2, 'sine', 0.15); // C5
    setTimeout(() => {
      playSynthesizedBeep(659.25, 0.2, 'sine', 0.15); // E5
    }, 100);
    setTimeout(() => {
      playSynthesizedBeep(783.99, 0.2, 'sine', 0.15); // G5
    }, 200);
    setTimeout(() => {
      playSynthesizedBeep(1046.50, 0.4, 'sine', 0.2); // C6 (طويلة ومبهجة)
    }, 300);
  },

  // صوت محاولة أخرى (نغمة هابطة خفيفة تمنع الإحباط)
  playFail: () => {
    playSynthesizedBeep(293.66, 0.15, 'triangle', 0.2); // D4
    setTimeout(() => {
      playSynthesizedBeep(220.00, 0.3, 'triangle', 0.2); // A3
    }, 150);
  },

  // صوت سحر بريق النجمات والتفاعل
  playSparkle: () => {
    const freqs = [1000, 1200, 1400, 1600, 1800];
    freqs.forEach((freq, idx) => {
      setTimeout(() => {
        playSynthesizedBeep(freq, 0.08, 'sine', 0.08);
      }, idx * 60);
    });
  }
};

/**
 * تشغيل نطق النصوص عبر تقنية تحويل النص لكلام (Text-to-Speech API) باللهجة العربية
 */
export function speakText(text: string, onStart?: () => void, onEnd?: () => void) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('SpeechSynthesis API is not supported in this browser.');
    return;
  }

  // إيقاف أي قراءة مستمرة حالياً لتجنب تداخل الأصوات
  try {
    window.speechSynthesis.cancel();
  } catch (e) {
    console.warn(e);
  }

  const utterance = new SpeechSynthesisUtterance(text);
  
  // تحديد اللغة العربية بصورة أساسية
  utterance.lang = 'ar-SA';
  utterance.rate = 0.9;  // سرعة طفولية هادئة وسهلة الفهم
  utterance.pitch = 1.25; // صوت مرتفع ومبهج ومناسب للأطفال

  // محاولة اختيار صوت عربي مثالي في جهاز المستخدم
  if (window.speechSynthesis.getVoices) {
    const voices = window.speechSynthesis.getVoices();
    // البحث عن أصوات عربية (مثل ليلى أو ماجد)
    const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;

  // تشغيل القراءة الصوتية الفعالة
  window.speechSynthesis.speak(utterance);
}

/**
 * إيقاف الصوت الحالي فوراً
 */
export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}
