import { ColorTheme, Mode } from './types';

export const THEMES: Record<Mode, ColorTheme> = {
  neutral: {
    primary: '#ffffff',
    secondary: '#94A0AE',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #94A0AE 100%)',
    bgGradient: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0) 70%)',
    accent: '#ffffff',
    text: '#ffffff',
  },
  pump: {
    primary: '#FF4E02',
    secondary: '#EA5A9B',
    // Yellow -> Red -> Pink
    gradient: 'linear-gradient(135deg, #FFC20A 0%, #FF4E02 50%, #EA5A9B 100%)', 
    bgGradient: 'radial-gradient(circle at center, rgba(255, 78, 2, 0.15) 0%, rgba(0,0,0,0) 70%)',
    accent: '#FFC20A',
    text: '#ffffff',
  },
  calm: {
    primary: '#398EEA',
    secondary: '#874AE6',
    // Cyan -> Blue -> Purple
    gradient: 'linear-gradient(135deg, #18C8FF 0%, #398EEA 50%, #874AE6 100%)',
    bgGradient: 'radial-gradient(circle at center, rgba(57, 142, 234, 0.15) 0%, rgba(0,0,0,0) 70%)',
    accent: '#18C8FF',
    text: '#ffffff',
  }
};

export const NAV_ITEMS = [
  { label: 'Methodology', href: '#methodology' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
];