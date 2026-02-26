import React, { useMemo } from 'react';
import { useNews } from '../context/NewsContext';
import { NewsCard } from '../components/NewsCard';

export const BookmarksPage: React.FC = () => {
  const { news, bookmarks } = useNews();

  const bookmarkedNews = useMemo(
    () => news.filter(n => bookmarks.includes(n.id)),
    [news, bookmarks]
  );

  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">Marcadores</h1>
      {bookmarkedNews.length === 0 ? (
        <p className="text-sm text-slate-500">
          Todavía no has guardado ninguna noticia. Desde el feed o el detalle puedes marcar tus favoritas.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {bookmarkedNews.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};
