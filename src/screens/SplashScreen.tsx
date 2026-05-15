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
    }, 1400);
    return () => clearTimeout(id);
  }, [user, onboarded, resetTo]);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'var(--tnf-bg)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 22, overflow: 'hidden',
    }}>
      {/* Ambient gradient halo behind the mark */}
      <div aria-hidden style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 320, height: 320, transform: 'translate(-50%, -55%)',
        background: 'radial-gradient(circle, rgba(255,45,85,0.18) 0%, rgba(255,138,26,0.08) 35%, transparent 70%)',
        filter: 'blur(8px)', pointerEvents: 'none',
        animation: 'tnf-splash-halo 2.4s var(--tnf-ease-out) infinite alternate',
      }}/>

      <div className="tnf-splash-mark" style={{
        position: 'relative',
        width: 124, height: 124, borderRadius: 28,
        display: 'grid', placeItems: 'center',
        background: 'var(--tnf-gradient-perf)',
        boxShadow: '0 24px 64px rgba(255,45,85,0.28), 0 0 0 1px rgba(255,255,255,0.06) inset',
      }}>
        {/* Monogram T from the brand mark */}
        <svg viewBox="0 0 64 64" width="68" height="68" fill="none">
          <path d="M14 18h36v8H37v28h-10V26H14z" fill="#fff"/>
          <path d="M16 42 l5 0 l3 -5 l4 8 l4 -6 l3 4 l5 -3 l4 5" stroke="rgba(255,255,255,0.85)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </div>

      <div style={{
        fontFamily: 'var(--tnf-font-sans)',
        fontSize: 17, fontWeight: 800, letterSpacing: '0.32em',
        color: 'var(--tnf-fg-1)',
        animation: 'tnf-splash-fadein 700ms var(--tnf-ease-out) both',
        animationDelay: '300ms',
      }}>TRACKNFIT</div>

      <div style={{
        fontFamily: 'var(--tnf-font-sans)',
        fontSize: 12, fontWeight: 500, color: 'var(--tnf-fg-4)',
        letterSpacing: '0.08em',
        animation: 'tnf-splash-fadein 700ms var(--tnf-ease-out) both',
        animationDelay: '500ms',
      }}>Performance · Précision · Progrès</div>

      <style>{`
        @keyframes tnf-splash-halo {
          0%   { opacity: 0.55; transform: translate(-50%, -55%) scale(0.92); }
          100% { opacity: 1;    transform: translate(-50%, -55%) scale(1.06); }
        }
        @keyframes tnf-splash-fadein {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes tnf-splash-mark-in {
          0%   { opacity: 0; transform: scale(0.7); }
          70%  { opacity: 1; transform: scale(1.04); }
          100% { opacity: 1; transform: scale(1); }
        }
        .tnf-splash-mark {
          animation: tnf-splash-mark-in 720ms var(--tnf-ease-spring) both;
        }
      `}</style>
    </div>
  );
};
