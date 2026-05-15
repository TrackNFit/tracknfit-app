// src/screens/ProfileLoaderScreen.tsx — "On prépare ton programme" with progress.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Eyebrow } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const ProfileLoaderScreen: React.FC = () => {
  const resetTo = useStore((s) => s.resetTo);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const ms = 1800;
    const start = Date.now();
    const id = setInterval(() => {
      const pct = Math.min(1, (Date.now() - start) / ms);
      setProgress(pct);
      if (pct >= 1) {
        clearInterval(id);
        setTimeout(() => {
          useStore.getState().openSheet('paywall');
          resetTo('home');
        }, 200);
      }
    }, 30);
    return () => clearInterval(id);
  }, [resetTo]);

  const steps = [
    'Analyse de ton profil',
    'Génération du programme',
    'Calibration des charges',
    'Plan nutrition adapté',
  ];

  return (
    <div style={{
      position: 'absolute', inset: 0,
      padding: 'calc(var(--tnf-safe-top) + 80px) 32px',
      display: 'flex', flexDirection: 'column', gap: 28,
    }}>
      <div>
        <Eyebrow>PRÉPARATION</Eyebrow>
        <h1 style={{ marginTop: 6, fontSize: 28, letterSpacing: '-0.026em', lineHeight: 1.12 }}>
          {t('profile_builder.ready_title')}
        </h1>
        <p style={{ marginTop: 8, color: 'var(--tnf-fg-3)' }}>{t('profile_builder.ready_sub')}</p>
      </div>

      <div style={{ height: 6, borderRadius: 3, background: 'var(--tnf-surface-2)', overflow: 'hidden' }}>
        <div style={{ width: `${progress * 100}%`, height: '100%', background: 'var(--tnf-gradient-perf)', transition: 'width 60ms linear' }}/>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {steps.map((label, i) => {
          const done = progress > (i + 1) / steps.length - 0.05;
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: done ? 1 : 0.4 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: done ? 'var(--tnf-success)' : 'var(--tnf-surface-3)',
                display: 'grid', placeItems: 'center', color: 'var(--tnf-fg-on-accent)',
                fontSize: 12, fontWeight: 800,
                transition: 'background var(--tnf-dur-base)',
              }}>{done ? '✓' : ''}</div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
