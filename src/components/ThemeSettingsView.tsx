import React, { useState } from 'react';
import { Check, Moon, Palette, RotateCcw, Sun, Type } from 'lucide-react';
import {
  ACCENT_SWATCHES,
  APP_THEMES,
  DEFAULT_THEME_PREFS,
  FONT_FAMILY_MAP,
  FONT_SIZE_MAP,
} from '../utils/themes';
import {
  FontFamilyOption,
  FontSizeOption,
  ThemeId,
  ThemePreferences,
} from '../types/songbook';

interface ThemeSettingsViewProps {
  currentPrefs: ThemePreferences;
  isSignedIn: boolean;
  onSavePreferences: (prefs: ThemePreferences) => Promise<void>;
}

export const ThemeSettingsView: React.FC<ThemeSettingsViewProps> = ({
  currentPrefs,
  isSignedIn,
  onSavePreferences,
}) => {
  const [draft, setDraft] = useState<ThemePreferences>(currentPrefs);
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const selectedPalette =
    APP_THEMES.find((t) => t.id === draft.themeId) ?? APP_THEMES[0];
  const previewTokens =
    draft.mode === 'dark' ? selectedPalette.dark : selectedPalette.light;
  const previewFonts =
    FONT_FAMILY_MAP[draft.fontFamily] ?? FONT_FAMILY_MAP.editorial;
  const previewSize = FONT_SIZE_MAP[draft.fontSize] ?? FONT_SIZE_MAP.md;

  const handleSelectThemeCard = (themeId: ThemeId) => {
    const pal = APP_THEMES.find((t) => t.id === themeId) ?? APP_THEMES[0];
    setDraft((prev) => ({
      ...prev,
      themeId: pal.id,
      mode: pal.defaultMode,
      accentColor: pal.defaultAccent,
    }));
    setSavedFeedback(false);
  };

  const handleApplyAndSave = async () => {
    setSaving(true);
    try {
      await onSavePreferences(draft);
      setSavedFeedback(true);
      window.setTimeout(() => setSavedFeedback(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setDraft(DEFAULT_THEME_PREFS);
    setSaving(true);
    try {
      await onSavePreferences(DEFAULT_THEME_PREFS);
      setSavedFeedback(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="py-10">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-2">
            Studio Appearance &amp; Typography
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)] text-balance">
            Professional App Themes &amp; Display Settings
          </h2>
          <p className="mt-2 text-base text-[var(--gc-text-secondary)] max-w-2xl leading-relaxed">
            Preview any of the 7 stage and studio themes, switch Light/Dark mode, customize accent
            colors, and tune choir-stand font scale before applying across the entire app.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface)] text-xs font-medium text-[var(--gc-text)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
          <button
            type="button"
            onClick={() => void handleApplyAndSave()}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <Check className="w-4 h-4" />
            <span>
              {saving
                ? 'Saving...'
                : savedFeedback
                  ? 'Theme Saved & Applied'
                  : isSignedIn
                    ? 'Apply & Save to Account'
                    : 'Apply & Save Locally'}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Controls: 7 Themes + Options */}
        <div className="lg:col-span-7 space-y-6">
          {/* 7 Selectable Themes */}
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
            <h3 className="text-lg font-serif font-semibold text-[var(--gc-text)] mb-4">
              1. Select Studio Theme (7 Presets)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {APP_THEMES.map((theme) => {
                const isSelected = draft.themeId === theme.id;
                const swatchSet =
                  theme.defaultMode === 'dark' ? theme.dark : theme.light;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handleSelectThemeCard(theme.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--gc-accent)] bg-[var(--gc-surface-alt)]'
                        : 'border-[var(--gc-border)] bg-[var(--gc-surface-muted)] hover:border-[var(--gc-border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-serif font-semibold text-sm text-[var(--gc-text)]">
                        {theme.name}
                      </span>
                      <div className="flex items-center gap-1">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: swatchSet.bg }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: theme.defaultAccent }}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                      {theme.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Light/Dark Mode & Custom Accent */}
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-5">
            <div>
              <h3 className="text-lg font-serif font-semibold text-[var(--gc-text)] mb-3">
                2. Light / Dark Mode &amp; Custom Accent Color
              </h3>
              <div className="inline-flex p-1 rounded-lg bg-[var(--gc-surface-alt)] border border-[var(--gc-border)]">
                <button
                  type="button"
                  onClick={() => setDraft((p) => ({ ...p, mode: 'light' }))}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium cursor-pointer ${
                    draft.mode === 'light'
                      ? 'bg-[var(--gc-surface)] text-[var(--gc-text)] shadow-sm'
                      : 'text-[var(--gc-text-muted)]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDraft((p) => ({ ...p, mode: 'dark' }))}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium cursor-pointer ${
                    draft.mode === 'dark'
                      ? 'bg-[var(--gc-surface)] text-[var(--gc-text)] shadow-sm'
                      : 'text-[var(--gc-text-muted)]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--gc-text)] mb-2.5">
                <Palette className="w-3.5 h-3.5 text-[var(--gc-accent)]" />
                <span>Custom Accent Color</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {ACCENT_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.value}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, accentColor: swatch.value }))}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer ${
                      draft.accentColor.toLowerCase() === swatch.value.toLowerCase()
                        ? 'border-[var(--gc-text)] font-semibold bg-[var(--gc-surface-alt)]'
                        : 'border-[var(--gc-border)] bg-[var(--gc-surface-muted)]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: swatch.value }}
                    />
                    <span>{swatch.label}</span>
                  </button>
                ))}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)] text-xs cursor-pointer">
                  <span>Custom:</span>
                  <input
                    type="color"
                    value={draft.accentColor}
                    onChange={(e) => setDraft((p) => ({ ...p, accentColor: e.target.value }))}
                    className="w-5 h-5 border-0 bg-transparent cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Font Size & Typography */}
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-5">
            <h3 className="text-lg font-serif font-semibold text-[var(--gc-text)] flex items-center gap-2">
              <Type className="w-4 h-4 text-[var(--gc-accent)]" />
              <span>3. Font Size &amp; Typography</span>
            </h3>

            <div>
              <span className="text-xs font-semibold text-[var(--gc-text-muted)] uppercase tracking-wider block mb-2">
                Adjustable Font Size
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(FONT_SIZE_MAP) as FontSizeOption[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, fontSize: sz }))}
                    className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                      draft.fontSize === sz
                        ? 'border-[var(--gc-accent)] bg-[var(--gc-accent)] text-[var(--gc-accent-fg)]'
                        : 'border-[var(--gc-border)] bg-[var(--gc-surface-muted)] text-[var(--gc-text)]'
                    }`}
                  >
                    {FONT_SIZE_MAP[sz].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--gc-text-muted)] uppercase tracking-wider block mb-2">
                Changeable Typography Pairing
              </span>
              <div className="space-y-2">
                {(Object.keys(FONT_FAMILY_MAP) as FontFamilyOption[]).map((ff) => (
                  <button
                    key={ff}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, fontFamily: ff }))}
                    className={`w-full text-left p-3 rounded-lg border cursor-pointer ${
                      draft.fontFamily === ff
                        ? 'border-[var(--gc-accent)] bg-[var(--gc-surface-alt)]'
                        : 'border-[var(--gc-border)] bg-[var(--gc-surface-muted)]'
                    }`}
                  >
                    <div
                      className="text-sm font-semibold text-[var(--gc-text)]"
                      style={{ fontFamily: FONT_FAMILY_MAP[ff].display }}
                    >
                      {FONT_FAMILY_MAP[ff].label}
                    </div>
                    <div
                      className="text-xs text-[var(--gc-text-muted)] mt-0.5"
                      style={{ fontFamily: FONT_FAMILY_MAP[ff].body }}
                    >
                      {FONT_FAMILY_MAP[ff].sample}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Live Theme Preview Pane */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-2 font-semibold">
              Live Theme Preview (Before Applying)
            </div>
            <div
              className="rounded-xl p-6 border transition-all"
              style={{
                backgroundColor: previewTokens.bg,
                borderColor: previewTokens.border,
                color: previewTokens.text,
                fontFamily: previewFonts.body,
                fontSize: previewSize.px,
              }}
            >
              <div
                className="text-xs uppercase tracking-widest mb-2"
                style={{ color: previewTokens.textMuted }}
              >
                {selectedPalette.name} · {draft.mode.toUpperCase()} MODE
              </div>
              <h4
                className="text-2xl font-semibold mb-2"
                style={{ fontFamily: previewFonts.display }}
              >
                You Are Worthy Lord
              </h4>
              <p className="text-sm mb-4" style={{ color: previewTokens.textSecondary }}>
                Ethiopian Gospel Worship · Practice Key: G Major · 72 BPM (6/8)
              </p>

              <div
                className="p-4 rounded-lg border mb-4"
                style={{
                  backgroundColor: previewTokens.surface,
                  borderColor: previewTokens.border,
                }}
              >
                <div
                  className="text-xs uppercase tracking-wider mb-1.5"
                  style={{ color: previewTokens.textMuted }}
                >
                  Chorus Chord Chart
                </div>
                <div
                  className="font-mono text-sm p-2.5 rounded border mb-3"
                  style={{
                    backgroundColor: previewTokens.surfaceMuted,
                    borderColor: previewTokens.border,
                  }}
                >
                  | 1add9 - | 4maj7 - | 1/5 - | 5sus4 5 |
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="px-3 py-1.5 rounded text-xs font-semibold"
                    style={{ backgroundColor: draft.accentColor, color: '#FFFFFF' }}
                  >
                    Play Section
                  </span>
                  <span
                    className="px-3 py-1.5 rounded text-xs border"
                    style={{
                      backgroundColor: previewTokens.surfaceAlt,
                      borderColor: previewTokens.borderStrong,
                    }}
                  >
                    Save Favourite
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleApplyAndSave()}
                className="w-full py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: draft.accentColor, color: '#FFFFFF' }}
              >
                {saving ? 'Saving Preferences...' : 'Apply This Theme Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
