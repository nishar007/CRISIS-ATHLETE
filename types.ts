export type Mode = 'neutral' | 'pump' | 'calm';

export interface ColorTheme {
  primary: string;
  secondary: string;
  gradient: string;
  bgGradient: string;
  accent: string;
  text: string;
}

export interface NavItem {
  label: string;
  href: string;
}
