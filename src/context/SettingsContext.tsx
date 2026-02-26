import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface Settings {
  theme: Theme;
  favoriteStacks: string[];
  mutedKeywords: string[];
  focusMode: boolean; // oculta hype (AI, crypto, etc.)
}

interface SettingsContextValue extends Settings {
  setTheme: (t: Theme) => void;
  setFavoriteStacks: (stacks: string[]) => void;
  setMutedKeywords: (keywords: string[]) => void;
  setFocusMode: (value: boolean) => void;
}

const defaultSettings: Settings = {
  theme: 'system',
  favoriteStacks: ['react', 'typescript'],
  mutedKeywords: [],
  focusMode: false,
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (settings.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.toggle(
        'dark',
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }
  }, [settings.theme]);

  const value: SettingsContextValue = {
    ...settings,
    setTheme: theme => setSettings(prev => ({ ...prev, theme })),
    setFavoriteStacks: favoriteStacks => setSettings(prev => ({ ...prev, favoriteStacks })),
    setMutedKeywords: mutedKeywords => setSettings(prev => ({ ...prev, mutedKeywords })),
    setFocusMode: focusMode => setSettings(prev => ({ ...prev, focusMode })),
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
};
