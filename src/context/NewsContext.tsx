import React, { createContext, useContext, useMemo, useState } from 'react';
import { type NewsItem } from '../types';
import { mockNews } from '../data/mockNews';

interface NewsContextValue {
  news: NewsItem[];
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
}

const NewsContext = createContext<NewsContextValue | undefined>(undefined);

export const NewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const toggleBookmark = (id: string) => {
    setBookmarks(prev =>
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const isBookmarked = (id: string) => bookmarks.includes(id);

  const value = useMemo(
    () => ({ news: mockNews, bookmarks, toggleBookmark, isBookmarked }),
    [bookmarks]
  );

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};

export const useNews = () => {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error('useNews must be used within NewsProvider');
  return ctx;
};
