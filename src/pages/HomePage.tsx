import React, { useMemo, useState } from 'react';
import { useNews } from '../context/NewsContext';
import { SidebarFilters } from '../components/SidebarFilters';
import { NewsCard } from '../components/NewsCard';
import { useSettings } from '../context/SettingsContext';

export const HomePage: React.FC = () => {
  const { news } = useNews();
  const { favoriteStacks, mutedKeywords, focusMode } = useSettings();

  const [selectedStacks, setSelectedStacks] = useState<string[]>(favoriteStacks);
  const [difficulty, setDifficulty] = useState<'junior' | 'mid' | 'senior' | 'all'>('all');
  const [contentType, setContentType] = useState<'article' | 'video' | 'podcast' | 'all'>('all');
  const [maxReadTime, setMaxReadTime] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  const filteredNews = useMemo(() => {
    return news.filter(item => {
      if (selectedStacks.length && !item.techStack.some(t => selectedStacks.includes(t))) {
        return false;
      }
      if (difficulty !== 'all' && item.difficulty !== difficulty) return false;
      if (contentType !== 'all' && item.contentType !== contentType) return false;
      if (maxReadTime !== null && item.readTimeMinutes > maxReadTime) return false;

      const text = (item.title + ' ' + item.summary).toLowerCase();
      if (search && !text.includes(search.toLowerCase())) return false;

      if (focusMode) {
        const hypeWords = ['ai', 'blockchain', 'crypto', 'nft'];
        if (hypeWords.some(w => text.includes(w))) return false;
      }

      if (mutedKeywords.length) {
        if (mutedKeywords.some(k => text.includes(k.toLowerCase()))) return false;
      }

      return true;
    });
  }, [news, selectedStacks, difficulty, contentType, maxReadTime, search, focusMode, mutedKeywords]);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <SidebarFilters
        selectedStacks={selectedStacks}
        onStacksChange={setSelectedStacks}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        contentType={contentType}
        onContentTypeChange={setContentType}
        maxReadTime={maxReadTime}
        onMaxReadTimeChange={setMaxReadTime}
      />

      <section className="flex-1 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h1 className="text-lg font-semibold">Feed de desarrollo de software</h1>
          <input
            type="search"
            placeholder="Buscar por título o resumen..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full sm:w-64 text-xs border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
          />
        </div>

        {filteredNews.length === 0 ? (
          <p className="text-sm text-slate-500 mt-4">
            No hay resultados con los filtros actuales. Prueba a relajarlos un poco.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredNews.map(item => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
