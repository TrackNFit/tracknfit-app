// src/screens/SplashScreen.tsx — animated logo, then bridge to onboarding or home.

import React from 'react';
import { useStore } from '../stores/useStore';

export const SplashScreen: React.FC = () => {
  const user = useStore((s) => s.user);
  const onboarded = useStore((s) => s.onboarded);
  const resetTo = useStore((s) => s.resetTo);

  React.useEffect(() => {
    const id = setTimeout(() => {
      if (user && onboarded) resetTo('home');
      else if (user)        resetTo('profile_builder');
      else                  resetTo('onboarding');
    }, 1100);
    return () => clearTimeout(id);
  }, [user, onboarded, resetTo]);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'var(--tnf-bg)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 28,
    }}>
      <div className="splash-mark" style={{
        animation: 'tnf-breathe 1.6s ease-in-out infinite',
        display: 'grid', placeItems: 'center',
      }}>
        <svg viewBox="0 0 100 100" width="120" height="120">
          {/* Stylised T-monogram from the logo */}
          <path d="M18 22h64v10H58v50h-12V32H18z" fill="var(--tnf-fg-1)"/>
          <path d="M30 50 l8 0 l4 -6 l6 12 l5 -8 l5 6 l8 -4 l6 8" stroke="var(--tnf-brand-red)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{
        fontSize: 22, fontWeight: 800, letterSpacing: '0.18em',
        color: 'var(--tnf-fg-1)',
      }}>TRACKNFIT</div>
      <style>{`
        @keyframes tnf-breathe {
          0%,100% { transform: scale(1); opacity: 1; }
          50%     { transform: scale(1.06); opacity: 0.85; }
        }
      `}</style>
    </div>
  );
};
