import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaCode, FaBookmark, FaCog, FaHome } from 'react-icons/fa';
import { useSettings } from '../context/SettingsContext';

export const Header: React.FC = () => {
  const { theme, setTheme } = useSettings();

  return (
    <header className="
      border-b border-slate-200 dark:border-slate-800
      bg-[#F7F9FC]/80 dark:bg-[#0F172A]/80
      backdrop-blur-md shadow-sm
    ">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <FaCode className="text-[#3B82F6]" />
          <span className="font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            DevPulse
          </span>
          <span className="text-xs text-slate-500 ml-2 hidden sm:inline">
            El pulso del desarrollo de software
          </span>
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          {[
            { to: '/', label: 'Inicio', icon: <FaHome /> },
            { to: '/bookmarks', label: 'Marcadores', icon: <FaBookmark /> },
            { to: '/settings', label: 'Configuración', icon: <FaCog /> },
          ].map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `
                flex items-center gap-1 transition-colors
                ${isActive
                  ? 'text-[#3B82F6]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#06B6D4]'
                }
              `
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {/* THEME SELECT */}
          <select
            value={theme}
            onChange={e => setTheme(e.target.value as any)}
            className="
              text-xs border border-slate-300 dark:border-slate-700
              rounded px-2 py-1 bg-white dark:bg-slate-900
              text-slate-700 dark:text-slate-200
              hover:border-[#3B82F6] transition-colors
            "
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
