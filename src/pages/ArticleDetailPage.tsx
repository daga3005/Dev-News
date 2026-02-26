import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import { FaArrowLeft, FaExternalLinkAlt, FaBookmark, FaRegBookmark } from 'react-icons/fa';

export const ArticleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { news, isBookmarked, toggleBookmark } = useNews();

  const item = news.find(n => n.id === id);

  if (!item) {
    return (
      <div>
        <Link to="/" className="text-sm text-indigo-600 hover:underline flex items-center gap-1 mb-4">
          <FaArrowLeft /> Volver al inicio
        </Link>
        <p className="text-sm text-slate-500">No se ha encontrado la noticia.</p>
      </div>
    );
  }

  const bookmarked = isBookmarked(item.id);

  return (
    <div className="max-w-3xl">
      <Link to="/" className="text-sm text-indigo-600 hover:underline flex items-center gap-1 mb-4">
        <FaArrowLeft /> Volver al inicio
      </Link>

      <div className="flex justify-between items-start gap-4 mb-2">
        <div>
          <h1 className="text-xl font-semibold mb-1">{item.title}</h1>
          <p className="text-xs text-slate-500">
            {item.source} · {new Date(item.publishedAt).toLocaleString()} · {item.readTimeMinutes} min
          </p>
        </div>
        <button
          onClick={() => toggleBookmark(item.id)}
          className="text-slate-400 hover:text-indigo-500"
        >
          {bookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-[11px] mb-4">
        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
          {item.difficulty.toUpperCase()}
        </span>
        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
          {item.contentType}
        </span>
        {item.techStack.map(tag => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="text-sm text-slate-700 dark:text-slate-200 mb-4">
        {item.summary}
      </p>

      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:underline mb-6"
      >
        Leer contenido completo en la fuente <FaExternalLinkAlt />
      </a>

      <div className="mt-6 text-xs text-slate-500">
        <p>
          Tip: podrías enriquecer esta vista con contenido extra como comentarios, notas personales o
          snippets relacionados al artículo.
        </p>
      </div>
    </div>
  );
};
