import React from 'react';
import { Link } from 'react-router-dom';
import { type NewsItem } from '../types';
import { FaBookmark, FaRegBookmark, FaFireAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { useNews } from '../context/NewsContext';

interface Props {
  item: NewsItem;
}

export const NewsCard: React.FC<Props> = ({ item }) => {
  const { isBookmarked, toggleBookmark } = useNews();
  const bookmarked = isBookmarked(item.id);

  return (
    <article className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-950 flex flex-col gap-2">
      <div className="flex justify-between items-start gap-2">
        <div>
          <Link
            to={`/article/${item.id}`}
            className="font-semibold text-sm hover:text-indigo-600"
          >
            {item.title}
          </Link>
          <p className="text-xs text-slate-500 mt-1">{item.source}</p>
        </div>
        <button
          onClick={() => toggleBookmark(item.id)}
          className="text-slate-400 hover:text-indigo-500"
          aria-label="Toggle bookmark"
        >
          {bookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">{item.summary}</p>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
          {item.difficulty.toUpperCase()}
        </span>
        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
          {item.contentType}
        </span>
        <span>{item.readTimeMinutes} min</span>
        {item.isTrending && (
          <span className="flex items-center gap-1 text-amber-500">
            <FaFireAlt /> trending
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1 mt-1">
        {item.techStack.map(tag => (
          <span
            key={tag}
            className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-2 flex justify-between items-center text-[11px]">
        <span className="text-slate-400">
          {new Date(item.publishedAt).toLocaleDateString()}
        </span>
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
        >
          Ver fuente <FaExternalLinkAlt />
        </a>
      </div>
    </article>
  );
};
