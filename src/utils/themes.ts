import { FontFamilyOption, FontSizeOption, ThemeId, ThemePreferences } from '../types/songbook';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  defaultMode: 'light' | 'dark';
  defaultAccent: string;
  light: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    surfaceMuted: string;
    border: string;
    borderStrong: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    secondary: string;
  };
  dark: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    surfaceMuted: string;
    border: string;
    borderStrong: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    secondary: string;
  };
}

export const APP_THEMES: ThemePalette[] = [
  {
    id: 'classic-light',
    name: 'Classic Light',
    description: 'Crisp archival ivory & white editorial paper with warm charcoal typography.',
    defaultMode: 'light',
    defaultAccent: '#14532D',
    light: {
      bg: '#FAF8F3',
      surface: '#FFFFFF',
      surfaceAlt: '#F2EDE4',
      surfaceMuted: '#FBF9F5',
      border: '#DFD8CA',
      borderStrong: '#D6CEBE',
      text: '#1C1917',
      textSecondary: '#44403C',
      textMuted: '#78716C',
      secondary: '#854D0E',
    },
    dark: {
      bg: '#161513',
      surface: '#1F1D1A',
      surfaceAlt: '#282521',
      surfaceMuted: '#1B1916',
      border: '#35312C',
      borderStrong: '#48423B',
      text: '#F5F2EB',
      textSecondary: '#D6D0C4',
      textMuted: '#A19A8E',
      secondary: '#D97706',
    },
  },
  {
    id: 'dark-studio',
    name: 'Dark Studio',
    description: 'Deep matte recording console dark gray with studio amber & emerald highlights.',
    defaultMode: 'dark',
    defaultAccent: '#10B981',
    light: {
      bg: '#F4F4F5',
      surface: '#FFFFFF',
      surfaceAlt: '#E4E4E7',
      surfaceMuted: '#FAFAFA',
      border: '#D4D4D8',
      borderStrong: '#A1A1AA',
      text: '#18181B',
      textSecondary: '#3F3F46',
      textMuted: '#71717A',
      secondary: '#B45309',
    },
    dark: {
      bg: '#0E0F12',
      surface: '#17191E',
      surfaceAlt: '#20232A',
      surfaceMuted: '#131519',
      border: '#2A2E37',
      borderStrong: '#383D49',
      text: '#F4F4F6',
      textSecondary: '#D1D5DB',
      textMuted: '#9CA3AF',
      secondary: '#F59E0B',
    },
  },
  {
    id: 'gospel-green',
    name: 'Gospel Green',
    description: 'Deep sanctuary forest green paired with burnished gold worship accents.',
    defaultMode: 'light',
    defaultAccent: '#14532D',
    light: {
      bg: '#F2F7F4',
      surface: '#FFFFFF',
      surfaceAlt: '#E4EFE8',
      surfaceMuted: '#F7FAF8',
      border: '#C8DDD0',
      borderStrong: '#AECBB9',
      text: '#0F2418',
      textSecondary: '#254433',
      textMuted: '#537360',
      secondary: '#B45309',
    },
    dark: {
      bg: '#07170E',
      surface: '#0C2316',
      surfaceAlt: '#133120',
      surfaceMuted: '#091C11',
      border: '#1D422C',
      borderStrong: '#28593C',
      text: '#ECFDF5',
      textSecondary: '#C6EBD8',
      textMuted: '#86B89D',
      secondary: '#EAB308',
    },
  },
  {
    id: 'ethiopian-gold',
    name: 'Ethiopian Gold',
    description: 'Warm parchment cream, rich Ethiopian coffee brown, and burnished bronze gold.',
    defaultMode: 'light',
    defaultAccent: '#92400E',
    light: {
      bg: '#FBF6EC',
      surface: '#FFFDF8',
      surfaceAlt: '#F3E8D2',
      surfaceMuted: '#FDF9F0',
      border: '#E5D3B3',
      borderStrong: '#D3B88C',
      text: '#2B1B12',
      textSecondary: '#4E3426',
      textMuted: '#7E5E4B',
      secondary: '#B45309',
    },
    dark: {
      bg: '#1A110B',
      surface: '#241810',
      surfaceAlt: '#312116',
      surfaceMuted: '#1E140D',
      border: '#442E20',
      borderStrong: '#5B3E2B',
      text: '#FDF6E9',
      textSecondary: '#E7D5B8',
      textMuted: '#B89D7A',
      secondary: '#F59E0B',
    },
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    description: 'Dignified liturgical plum & soft alabaster paired with warm gold highlights.',
    defaultMode: 'light',
    defaultAccent: '#6B21A8',
    light: {
      bg: '#F8F5FB',
      surface: '#FFFFFF',
      surfaceAlt: '#EFE8F7',
      surfaceMuted: '#FBF9FD',
      border: '#DFD2EE',
      borderStrong: '#CBB8E2',
      text: '#1F132B',
      textSecondary: '#432D58',
      textMuted: '#6F5885',
      secondary: '#B45309',
    },
    dark: {
      bg: '#120A1B',
      surface: '#1C1129',
      surfaceAlt: '#261838',
      surfaceMuted: '#160D21',
      border: '#37234F',
      borderStrong: '#4A306A',
      text: '#FAF5FF',
      textSecondary: '#E3D4F4',
      textMuted: '#AB94C6',
      secondary: '#F59E0B',
    },
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    description: 'Crisp ocean-mist white and deep cathedral sapphire blue for clean readability.',
    defaultMode: 'light',
    defaultAccent: '#0369A1',
    light: {
      bg: '#F3F8FC',
      surface: '#FFFFFF',
      surfaceAlt: '#E3EFF8',
      surfaceMuted: '#F8FBFE',
      border: '#C8DCEB',
      borderStrong: '#A9C8DF',
      text: '#0F2233',
      textSecondary: '#27435C',
      textMuted: '#57738C',
      secondary: '#0F766E',
    },
    dark: {
      bg: '#08131F',
      surface: '#0E1D2E',
      surfaceAlt: '#152940',
      surfaceMuted: '#0B1826',
      border: '#1F3A57',
      borderStrong: '#2C4E73',
      text: '#F0F9FF',
      textSecondary: '#CAE4F8',
      textMuted: '#88AECB',
      secondary: '#38BDF8',
    },
  },
  {
    id: 'amoled-black',
    name: 'AMOLED Black',
    description: 'Pure pitch-black #000000 mobile-first OLED display with crisp high-contrast surfaces.',
    defaultMode: 'dark',
    defaultAccent: '#16A34A',
    light: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      surfaceAlt: '#E2E8F0',
      surfaceMuted: '#F1F5F9',
      border: '#CBD5E1',
      borderStrong: '#94A3B8',
      text: '#09090B',
      textSecondary: '#27272A',
      textMuted: '#52525B',
      secondary: '#CA8A04',
    },
    dark: {
      bg: '#000000',
      surface: '#0A0A0A',
      surfaceAlt: '#141414',
      surfaceMuted: '#050505',
      border: '#262626',
      borderStrong: '#3A3A3A',
      text: '#FAFAFA',
      textSecondary: '#D4D4D8',
      textMuted: '#A1A1AA',
      secondary: '#FACC15',
    },
  },
];

export const ACCENT_SWATCHES = [
  { label: 'Forest Green', value: '#14532D' },
  { label: 'Emerald Studio', value: '#10B981' },
  { label: 'Ethiopian Gold', value: '#B45309' },
  { label: 'Royal Purple', value: '#7E22CE' },
  { label: 'Ocean Blue', value: '#0284C7' },
  { label: 'Crimson Brass', value: '#B91C1C' },
];

export const FONT_SIZE_MAP: Record<FontSizeOption, { label: string; px: string }> = {
  sm: { label: 'Compact (14px)', px: '14px' },
  md: { label: 'Standard (16px)', px: '16px' },
  lg: { label: 'Stage Large (18px)', px: '18px' },
  xl: { label: 'Choir Stand (20px)', px: '20px' },
};

export const FONT_FAMILY_MAP: Record<
  FontFamilyOption,
  { label: string; display: string; body: string; sample: string }
> = {
  editorial: {
    label: 'Editorial Monograph (Fraunces + Plus Jakarta Sans)',
    display: '"Fraunces", Georgia, serif',
    body: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    sample: 'Warm archival serif headings with crisp rehearsal body prose.',
  },
  modern: {
    label: 'Modern Studio (Outfit + DM Sans)',
    display: '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif',
    body: '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    sample: 'Clean geometric studio typography ideal for live stage tablets.',
  },
  classic: {
    label: 'Classic Hymnal (Playfair Display + Lora)',
    display: '"Playfair Display", Georgia, serif',
    body: '"Lora", Georgia, serif',
    sample: 'Traditional choral hymnal pairing with refined literary balance.',
  },
};

export const DEFAULT_THEME_PREFS: ThemePreferences = {
  themeId: 'classic-light',
  mode: 'light',
  accentColor: '#14532D',
  fontSize: 'md',
  fontFamily: 'editorial',
};

function getContrastText(hex: string): string {
  const cleaned = hex.replace('#', '');
  if (cleaned.length !== 6) return '#FFFFFF';
  const r = parseInt(cleaned.substring(0, 2), 16);
  const g = parseInt(cleaned.substring(2, 4), 16);
  const b = parseInt(cleaned.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#111827' : '#FFFFFF';
}

export function applyThemeToDocument(prefs: ThemePreferences): void {
  const palette = APP_THEMES.find((t) => t.id === prefs.themeId) ?? APP_THEMES[0];
  const tokens = prefs.mode === 'dark' ? palette.dark : palette.light;
  const fonts = FONT_FAMILY_MAP[prefs.fontFamily] ?? FONT_FAMILY_MAP.editorial;
  const size = FONT_SIZE_MAP[prefs.fontSize] ?? FONT_SIZE_MAP.md;

  const root = document.documentElement;
  if (prefs.mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.style.setProperty('--gc-bg', tokens.bg);
  root.style.setProperty('--gc-surface', tokens.surface);
  root.style.setProperty('--gc-surface-alt', tokens.surfaceAlt);
  root.style.setProperty('--gc-surface-muted', tokens.surfaceMuted);
  root.style.setProperty('--gc-border', tokens.border);
  root.style.setProperty('--gc-border-strong', tokens.borderStrong);
  root.style.setProperty('--gc-text', tokens.text);
  root.style.setProperty('--gc-text-secondary', tokens.textSecondary);
  root.style.setProperty('--gc-text-muted', tokens.textMuted);
  root.style.setProperty('--gc-accent', prefs.accentColor);
  root.style.setProperty('--gc-accent-hover', prefs.accentColor);
  root.style.setProperty('--gc-accent-fg', getContrastText(prefs.accentColor));
  root.style.setProperty('--gc-secondary', tokens.secondary);
  root.style.setProperty('--gc-font-display', fonts.display);
  root.style.setProperty('--gc-font-body', fonts.body);
  root.style.setProperty('--gc-base-size', size.px);
}
