import React from 'react';
import ReactDOM from 'react-dom/client';
import './core/colors_and_type.css';
import './index.css';
import { AppRouter } from './core/AppRouter';
import { useStore } from './stores/useStore';
import { setLocale } from './core/i18n';
import { initAuthListener } from './services/auth';
import { supabase } from './lib/supabase';

// Online / offline
window.addEventListener('online',  () => useStore.getState().setOnline(true));
window.addEventListener('offline', () => useStore.getState().setOnline(false));
useStore.getState().setOnline(navigator.onLine);

// i18n
setLocale(useStore.getState().language);
useStore.subscribe((s) => setLocale(s.language));

// Theme
const t0 = useStore.getState().theme;
if (t0 !== 'auto') document.documentElement.setAttribute('data-theme', t0);

// Supabase auth listener
initAuthListener();

// PWA manifest shortcut intents
const intentParam = new URLSearchParams(location.search).get('intent');

// Hydrate from Supabase then route to correct screen
supabase.auth.getSession().then(async ({ data: { session } }) => {
  const store = useStore.getState();

  if (session?.user) {
    const { loadSessions } = await import('./services/sessions');
    const { loadBodyMetrics } = await import('./services/bodyMetrics');
    const [remoteSessions, remoteMetrics] = await Promise.all([
      loadSessions(session.user.id),
      loadBodyMetrics(session.user.id),
    ]);
    if (remoteSessions.length > 0) useStore.setState({ sessions: remoteSessions });
    if (remoteMetrics.length > 0)  useStore.setState({ body_metrics: remoteMetrics });
  }

  // Handle intent shortcuts
  if (intentParam && session?.user) {
    if (intentParam === 'start_session') { store.navigate('session_type'); return; }
    if (intentParam === 'log_weight')    { store.navigate('body_metric_input'); return; }
    if (intentParam === 'ai_coach')      { store.navigate('ai_coach'); return; }
  }

  // Route from splash
  if (store.stack[0]?.name === 'splash') {
    if (session?.user && store.onboarded) store.resetTo('home');
    else if (session?.user)               store.resetTo('profile_builder');
    else                                  store.resetTo('onboarding');
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(<AppRouter />);
