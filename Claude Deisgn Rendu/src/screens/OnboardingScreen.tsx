// src/screens/OnboardingScreen.tsx — 3 slides (tracking / muscle map / coach IA).
// Each slide has an inline SVG illustration (clean, monoline, no emoji).

import React from 'react';
import { useStore } from '../stores/useStore';
import { Button, ButtonGhost, Eyebrow } from '../components/ui/tnf';
import { t } from '../core/i18n';

const slides = [
  {
    title_key: 'onboarding.slide1_title',
    sub_key:   'onboarding.slide1_sub',
    art: <SlideArtTracking/>,
  },
  {
    title_key: 'onboarding.slide2_title',
    sub_key:   'onboarding.slide2_sub',
    art: <SlideArtMuscleMap/>,
  },
  {
    title_key: 'onboarding.slide3_title',
    sub_key:   'onboarding.slide3_sub',
    art: <SlideArtCoach/>,
  },
];

export const OnboardingScreen: React.FC = () => {
  const [i, setI] = React.useState(0);
  const resetTo = useStore((s) => s.resetTo);
  const slide = slides[i];

  const next = () => {
    if (i < slides.length - 1) setI(i + 1);
    else resetTo('auth');
  };

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      padding: 'calc(var(--tnf-safe-top) + 24px) 24px calc(var(--tnf-safe-bottom) + 24px)',
    }}>
      {/* Top row: step indicator + skip */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {slides.map((_, k) => (
            <div key={k} style={{
              width: k === i ? 24 : 6, height: 6, borderRadius: 3,
              background: k === i ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-3)',
              transition: 'width var(--tnf-dur-base) var(--tnf-ease-ios)',
            }}/>
          ))}
        </div>
        <ButtonGhost size="sm" onClick={() => resetTo('auth')}>Passer</ButtonGhost>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 32 }}>
        <div style={{ display: 'grid', placeItems: 'center', height: 280 }}>{slide.art}</div>
        <div>
          <Eyebrow style={{ marginBottom: 8 }}>{`ÉTAPE 0${i + 1}`}</Eyebrow>
          <h1 style={{ fontSize: 32, letterSpacing: '-0.030em', lineHeight: 1.05 }}>{t(slide.title_key)}</h1>
          <p style={{ marginTop: 12, color: 'var(--tnf-fg-3)', fontSize: 15, lineHeight: 1.5 }}>
            {t(slide.sub_key)}
          </p>
        </div>
      </div>

      <Button full size="lg" onClick={next}>
        {i < slides.length - 1 ? t('common.continue') : t('onboarding.get_started')}
      </Button>
    </div>
  );
};

// ----- Illustrations (clean monoline SVG, no emoji) -----

function SlideArtTracking() {
  return (
    <svg viewBox="0 0 320 280" width="280" height="240">
      {/* Card behind */}
      <rect x="20" y="40" width="280" height="200" rx="24" fill="var(--tnf-surface-1)"/>
      {/* Header */}
      <rect x="40" y="60" width="84" height="10" rx="3" fill="var(--tnf-surface-3)"/>
      <rect x="40" y="78" width="140" height="18" rx="4" fill="var(--tnf-fg-1)"/>
      {/* Set rows */}
      {[0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(40 ${112 + i * 26})`}>
          <text x="0" y="14" fontFamily="JetBrains Mono" fontSize="12" fill="var(--tnf-fg-3)">{i + 1}</text>
          <rect x="20" y="2" width="40" height="14" rx="3" fill={i === 0 ? 'var(--tnf-warning-soft)' : 'var(--tnf-surface-2)'}/>
          <text x="78" y="14" fontFamily="JetBrains Mono" fontSize="12" fill="var(--tnf-fg-1)" fontWeight="600">{60 + i * 10}.0 kg</text>
          <text x="158" y="14" fontFamily="JetBrains Mono" fontSize="12" fill="var(--tnf-fg-1)" fontWeight="600">{i === 0 ? 8 : 5} reps</text>
          <circle cx="222" cy="9" r="9" fill={i < 3 ? '#34C759' : 'var(--tnf-surface-3)'}/>
          {i < 3 && <path d="M218 9 l3 3 l5 -6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>}
        </g>
      ))}
      {/* Floating rest pill */}
      <g transform="translate(86 220)">
        <rect x="0" y="0" width="148" height="38" rx="19" fill="#0A0A0B"/>
        <circle cx="22" cy="19" r="11" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none"/>
        <path d="M22 8 a11 11 0 0 1 11 11" stroke="url(#tg1)" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <text x="42" y="24" fontFamily="JetBrains Mono" fontSize="14" fill="#fff" fontWeight="600">01:08 · Repos</text>
        <defs><linearGradient id="tg1"><stop offset="0" stopColor="#FF2D55"/><stop offset="1" stopColor="#FF8A1A"/></linearGradient></defs>
      </g>
    </svg>
  );
}

function SlideArtMuscleMap() {
  return (
    <svg viewBox="0 0 320 280" width="280" height="240">
      <rect x="20" y="20" width="280" height="240" rx="24" fill="var(--tnf-surface-1)"/>
      <g transform="translate(60 30)">
        {/* simplified front silhouette */}
        <ellipse cx="100" cy="22" rx="14" ry="16" fill="var(--tnf-surface-3)"/>
        <rect x="92" y="36" width="16" height="8" rx="2" fill="var(--tnf-surface-3)"/>
        <ellipse cx="73" cy="56" rx="14" ry="11" fill="#FFA572"/>
        <ellipse cx="127" cy="56" rx="14" ry="11" fill="#FFA572"/>
        <path d="M70 60 Q100 56 130 60 L128 92 Q100 100 72 92 Z" fill="#FF2D55"/>
        <rect x="88" y="98" width="24" height="50" rx="6" fill="#FFD7B5"/>
        <ellipse cx="60" cy="92" rx="9" ry="22" fill="#FFA572"/>
        <ellipse cx="140" cy="92" rx="9" ry="22" fill="#FF5A3C"/>
        <ellipse cx="54" cy="135" rx="8" ry="20" fill="var(--tnf-surface-3)"/>
        <ellipse cx="146" cy="135" rx="8" ry="20" fill="var(--tnf-surface-3)"/>
        <path d="M82 150 Q78 200 82 220 L96 220 L96 150 Z" fill="#FFD7B5"/>
        <path d="M118 150 Q122 200 118 220 L104 220 L104 150 Z" fill="#FFD7B5"/>
      </g>
    </svg>
  );
}

function SlideArtCoach() {
  return (
    <svg viewBox="0 0 320 280" width="280" height="240">
      <rect x="20" y="40" width="280" height="200" rx="24" fill="var(--tnf-surface-1)"/>
      {/* coach badge */}
      <rect x="40" y="62" width="40" height="40" rx="12" fill="url(#cgrad)"/>
      <path d="M52 82 l5 -10 l3 6 l4 -8 l3 6 l5 -4 l4 8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="92" y="68" width="120" height="10" rx="3" fill="var(--tnf-fg-1)"/>
      <rect x="92" y="84" width="80" height="8" rx="3" fill="var(--tnf-surface-3)"/>
      {/* Coach bubble */}
      <g transform="translate(40 120)">
        <rect x="0" y="0" width="220" height="48" rx="14" fill="var(--tnf-surface-2)"/>
        <rect x="14" y="12" width="180" height="8" rx="3" fill="var(--tnf-fg-2)"/>
        <rect x="14" y="26" width="140" height="8" rx="3" fill="var(--tnf-fg-3)"/>
      </g>
      {/* User bubble */}
      <g transform="translate(120 178)">
        <rect x="0" y="0" width="160" height="36" rx="14" fill="var(--tnf-fg-1)"/>
        <rect x="14" y="14" width="120" height="8" rx="3" fill="#fff"/>
      </g>
      <defs><linearGradient id="cgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF2D55"/><stop offset="1" stopColor="#FF8A1A"/></linearGradient></defs>
    </svg>
  );
}
