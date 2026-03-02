import React, { useMemo, useState } from 'react';
import { useNews } from '../context/NewsContext';
import { SidebarFilters } from '../components/SidebarFilters';
import { NewsCard } from '../components/NewsCard';
import { useSettings } from '../context/SettingsContext';
import Hero from '../components/Hero';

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">

        {/* Sidebar */}
        <aside className="
          w-full md:w-72 
          bg-white/70 dark:bg-slate-900/70 
          backdrop-blur 
          border border-slate-200 dark:border-slate-800 
          rounded-2xl p-6 shadow-xl 
          h-fit sticky top-6 space-y-6
        ">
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
        </aside>

        {/* Main content */}
        <section className="flex-1 flex flex-col gap-10">

          {/* Hero */}
         <Hero search={search} setSearch={setSearch}/>

          {/* Results */}
          {filteredNews.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p className="text-xl font-semibold">No hay resultados</p>
              <p className="text-sm mt-1">Prueba ajustando los filtros o la búsqueda</p>
            </div>
          ) : (
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map(item => (
                <div
                  key={item.id}
                  className="
                    bg-white dark:bg-slate-900 
                    border border-slate-200 dark:border-slate-800 
                    rounded-2xl shadow-sm 
                    hover:shadow-xl hover:scale-[1.02] 
                    transition-all overflow-hidden
                  "
                >
                  {/* Optional: placeholder image */}
                  <div className="h-40 bg-slate-200 dark:bg-slate-800" />

                  <div className="p-4">
                    <NewsCard item={item} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
