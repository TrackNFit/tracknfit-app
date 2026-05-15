// src/main.tsx — App entrypoint.
// Wire this up in Vite / Next.js. Requires `npm i react react-dom zustand`.

import React from 'react';
import ReactDOM from 'react-dom/client';
import './core/colors_and_type.css';
import { AppRouter } from './core/AppRouter';
import { useStore } from './stores/useStore';
import { setLocale } from './core/i18n';

// Sync online/offline
window.addEventListener('online',  () => useStore.getState().setOnline(true));
window.addEventListener('offline', () => useStore.getState().setOnline(false));
useStore.getState().setOnline(navigator.onLine);

// Sync language → i18n
setLocale(useStore.getState().language);
useStore.subscribe((s) => setLocale(s.language));

// Sync theme on first mount
const t0 = useStore.getState().theme;
if (t0 !== 'auto') document.documentElement.setAttribute('data-theme', t0);

ReactDOM.createRoot(document.getElementById('root')!).render(<AppRouter/>);
