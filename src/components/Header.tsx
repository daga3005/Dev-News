import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaCode, FaBookmark, FaCog, FaHome } from 'react-icons/fa';
import { useSettings } from '../context/SettingsContext';

export const Header: React.FC = () => {
  const { theme, setTheme } = useSettings();

  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FaCode className="text-indigo-500" />
          <span className="font-semibold tracking-tight">DevPulse</span>
          <span className="text-xs text-slate-500 ml-2 hidden sm:inline">
            El pulso del desarrollo de software
          </span>
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-1 hover:text-indigo-500 ${
                isActive ? 'text-indigo-600 font-medium' : 'text-slate-600 dark:text-slate-300'
              }`
            }
          >
            <FaHome /> <span>Inicio</span>
          </NavLink>
          <NavLink
            to="/bookmarks"
            className={({ isActive }) =>
              `flex items-center gap-1 hover:text-indigo-500 ${
                isActive ? 'text-indigo-600 font-medium' : 'text-slate-600 dark:text-slate-300'
              }`
            }
          >
            <FaBookmark /> <span>Marcadores</span>
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-1 hover:text-indigo-500 ${
                isActive ? 'text-indigo-600 font-medium' : 'text-slate-600 dark:text-slate-300'
              }`
            }
          >
            <FaCog /> <span>Configuración</span>
          </NavLink>

          <select
            value={theme}
            onChange={e => setTheme(e.target.value as any)}
            className="text-xs border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-900"
          >
            <option value="system">Sistema</option>
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
        </nav>
      </div>
    </header>
  );
};
