// src/components/RestPill.tsx — floating rest timer pill. Mounts globally; reads
// rest_timer_until from the store. Tap to skip.

import React from 'react';
import { useStore } from '../stores/useStore';

export const RestPill: React.FC = () => {
  const restUntil = useStore((s) => s.rest_timer_until);
  const stopRest = useStore((s) => s.stopRest);
  const [now, setNow] = React.useState(Date.now());

  React.useEffect(() => {
    if (!restUntil) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [restUntil]);

  if (!restUntil) return null;
  const remaining = Math.max(0, restUntil - now);
  const total = 120_000;          // assume default 2-min rest for ring fill ratio
  const pct = Math.max(0, Math.min(1, remaining / total));
  const seconds = Math.ceil(remaining / 1000);
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  if (remaining <= 0) { stopRest(); return null; }

  const circ = 94;
  const offset = (1 - pct) * circ;

  return (
    <div style={{
      position: 'absolute', left: '50%', transform: 'translateX(-50%)',
      bottom: 'calc(var(--tnf-tabbar-h) + var(--tnf-tabbar-bottom))',
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '8px 18px 8px 8px',
      borderRadius: 999,
      background: 'var(--tnf-card-dark-bg)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      color: 'var(--tnf-fg-on-dark)', zIndex: 35,
      boxShadow: 'var(--tnf-shadow-lg)',
    }}
    onClick={stopRest}
    role="button"
    >
      <div style={{ position: 'relative', width: 36, height: 36 }}>
        <svg viewBox="0 0 36 36" width="36" height="36" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="18" cy="18" r="15" stroke="var(--tnf-overlay-light-08)" strokeWidth="3" fill="none"/>
          <circle cx="18" cy="18" r="15" stroke="url(#rest-grad)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}/>
          <defs><linearGradient id="rest-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--tnf-brand-red)"/><stop offset="1" stopColor="var(--tnf-brand-orange)"/></linearGradient></defs>
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Repos</div>
        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>{mm}:{ss}</div>
      </div>
    </div>
  );
};
