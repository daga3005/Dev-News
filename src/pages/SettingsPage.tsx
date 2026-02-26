import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';

export const SettingsPage: React.FC = () => {
  const {
    theme,
    setTheme,
    favoriteStacks,
    setFavoriteStacks,
    mutedKeywords,
    setMutedKeywords,
    focusMode,
    setFocusMode,
  } = useSettings();

  const [favoriteStacksInput, setFavoriteStacksInput] = useState(favoriteStacks.join(', '));
  const [mutedKeywordsInput, setMutedKeywordsInput] = useState(mutedKeywords.join(', '));

  const handleSave = () => {
    setFavoriteStacks(
      favoriteStacksInput
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
    );
    setMutedKeywords(
      mutedKeywordsInput
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
    );
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-lg font-semibold">Configuración</h1>

      <section>
        <h2 className="text-sm font-medium mb-2">Tema</h2>
        <select
          value={theme}
          onChange={e => setTheme(e.target.value as any)}
          className="text-sm border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        >
          <option value="system">Sistema</option>
          <option value="light">Claro</option>
          <option value="dark">Oscuro</option>
        </select>
      </section>

      <section>
        <h2 className="text-sm font-medium mb-2">Stacks favoritos</h2>
        <p className="text-xs text-slate-500 mb-1">
          Se usarán como filtros por defecto en el feed (ej: react, typescript, devops).
        </p>
        <input
          type="text"
          value={favoriteStacksInput}
          onChange={e => setFavoriteStacksInput(e.target.value)}
          className="w-full text-sm border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        />
      </section>

      <section>
        <h2 className="text-sm font-medium mb-2">Palabras clave silenciadas</h2>
        <p className="text-xs text-slate-500 mb-1">
          No se mostrarán noticias que contengan estas palabras (ej: crypto, nft, blockchain).
        </p>
        <input
          type="text"
          value={mutedKeywordsInput}
          onChange={e => setMutedKeywordsInput(e.target.value)}
          className="w-full text-sm border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        />
      </section>

      <section className="flex items-center gap-2">
        <input
          id="focusMode"
          type="checkbox"
          checked={focusMode}
          onChange={e => setFocusMode(e.target.checked)}
          className="w-4 h-4"
        />
        <label htmlFor="focusMode" className="text-sm">
          Modo Focus (oculta noticias de hype como AI, crypto, etc.)
        </label>
      </section>

      <button
        onClick={handleSave}
        className="text-sm px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-700"
      >
        Guardar cambios
      </button>
    </div>
  );
};
