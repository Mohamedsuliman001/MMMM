/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LetterItem {
  id: string;
  letter: string;
  word: string;
  image: string; // URL or emoji fallback
  voiceText: string;
  color: string; // Tailwind bg color class
  borderColor: string; // Tailwind border color class
  textColor: string; // Tailwind text color class
  exampleSentence: string;
}

export interface NumberItem {
  id: string;
  numberValue: number;
  arabicNumeral: string;
  word: string;
  voiceText: string;
  color: string;
  textColor: string;
}

export interface ColorItem {
  id: string;
  name: string;
  hex: string;
  voiceText: string;
  colorClass: string; // tailwind bg class counterpart
  textColor: string;
  exampleObject: string; // e.g. "تفاحة حمراء"
  emoji: string;
}

export interface ShapeItem {
  id: string;
  name: string;
  description: string;
  voiceText: string;
  color: string;
  textColor: string;
  svgType: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star';
}

export interface QuizQuestion {
  id: string;
  type: 'letter' | 'number' | 'color' | 'shape';
  questionText: string;
  questionVoiceText: string;
  options: string[];
  correctAnswer: string;
  visualHint?: string; // e.g. emoji or numeral to display
  visualHintType?: 'emoji' | 'text' | 'color' | 'shape';
  visualHintColor?: string; // used for color visual hints
}

export interface AssetPaths {
  soundEffects: {
    click: string;
    success: string;
    fail: string;
    buttonTick: string;
    sparkle: string;
  };
  videoTutorials: {
  general: {
    avatarCartoon: string;
    logo: string;
  };
}
