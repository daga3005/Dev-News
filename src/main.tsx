import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { NewsProvider } from './context/NewsContext';
import { SettingsProvider } from './context/SettingsContext';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <SettingsProvider>
      <NewsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </NewsProvider>
    </SettingsProvider>
  </React.StrictMode>
);
