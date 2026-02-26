import React from 'react';
import { type Difficulty,type ContentType } from '../types';

interface Props {
  selectedStacks: string[];
  onStacksChange: (stacks: string[]) => void;
  difficulty: Difficulty | 'all';
  onDifficultyChange: (d: Difficulty | 'all') => void;
  contentType: ContentType | 'all';
  onContentTypeChange: (c: ContentType | 'all') => void;
  maxReadTime: number | null;
  onMaxReadTimeChange: (v: number | null) => void;
}

const ALL_STACKS = ['react', 'typescript', 'node', 'nestjs', 'kubernetes', 'devops', 'frontend', 'backend'];

export const SidebarFilters: React.FC<Props> = ({
  selectedStacks,
  onStacksChange,
  difficulty,
  onDifficultyChange,
  contentType,
  onContentTypeChange,
  maxReadTime,
  onMaxReadTimeChange,
}) => {
  const toggleStack = (stack: string) => {
    if (selectedStacks.includes(stack)) {
      onStacksChange(selectedStacks.filter(s => s !== stack));
    } else {
      onStacksChange([...selectedStacks, stack]);
    }
  };

  return (
    <aside className="w-full md:w-64 md:border-r md:border-slate-200 dark:md:border-slate-800 md:pr-4 mb-4 md:mb-0">
      <h2 className="text-sm font-semibold mb-2">Filtros</h2>

      <div className="mb-4">
        <p className="text-xs font-medium text-slate-500 mb-1">Stack tecnológico</p>
        <div className="flex flex-wrap gap-1">
          {ALL_STACKS.map(stack => (
            <button
              key={stack}
              onClick={() => toggleStack(stack)}
              className={`text-xs px-2 py-1 rounded-full border ${
                selectedStacks.includes(stack)
                  ? 'bg-indigo-50 border-indigo-400 text-indigo-700 dark:bg-indigo-900/40 dark:border-indigo-500'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {stack}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-medium text-slate-500 mb-1">Nivel</p>
        <select
          value={difficulty}
          onChange={e => onDifficultyChange(e.target.value as any)}
          className="w-full text-xs border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        >
          <option value="all">Todos</option>
          <option value="junior">Junior</option>
          <option value="mid">Mid</option>
          <option value="senior">Senior</option>
        </select>
      </div>

      <div className="mb-4">
        <p className="text-xs font-medium text-slate-500 mb-1">Tipo de contenido</p>
        <select
          value={contentType}
          onChange={e => onContentTypeChange(e.target.value as any)}
          className="w-full text-xs border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        >
          <option value="all">Todos</option>
          <option value="article">Artículo</option>
          <option value="video">Vídeo</option>
          <option value="podcast">Podcast</option>
        </select>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 mb-1">Tiempo máximo de lectura (min)</p>
        <input
          type="number"
          min={1}
          value={maxReadTime ?? ''}
          onChange={e => {
            const v = e.target.value;
            onMaxReadTimeChange(v ? Number(v) : null);
          }}
          className="w-full text-xs border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
        />
      </div>
    </aside>
  );
};
