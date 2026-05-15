// src/components/ui/MuscleMap.tsx
// Anatomical SVG with segmented muscle IDs. Pass `activation` map (0..1) to light
// up groups against the muscle-heatmap ramp. Front + back views.

import React from 'react';
import type { Muscle } from '../../core/types';

const RAMP = ['var(--tnf-muscle-rest)', 'var(--tnf-muscle-low)', 'var(--tnf-muscle-mid)', 'var(--tnf-muscle-high)', 'var(--tnf-muscle-peak)'];
function fillFor(v?: number): string {
  if (!v || v < 0.05) return RAMP[0];
  if (v < 0.30) return RAMP[1];
  if (v < 0.55) return RAMP[2];
  if (v < 0.80) return RAMP[3];
  return RAMP[4];
}

export interface MuscleMapProps {
  activation?: Partial<Record<Muscle, number>>;
  view?: 'front' | 'back' | 'both';
  height?: number;
}

export const MuscleMap: React.FC<MuscleMapProps> = ({ activation = {}, view = 'both', height = 280 }) => {
  const f = (m: Muscle) => fillFor(activation[m]);
  // Body outline + simplified muscle segments. Coordinates designed on a 200x300 viewport per side.
  const front = (
    <g>
      {/* head */}
      <ellipse cx="100" cy="22" rx="14" ry="16" fill="var(--tnf-muscle-rest)"/>
      {/* neck */}
      <rect x="92" y="36" width="16" height="8" rx="2" fill="var(--tnf-muscle-rest)"/>
      {/* shoulders */}
      <ellipse cx="73" cy="56" rx="14" ry="11" fill={f('epaules')}/>
      <ellipse cx="127" cy="56" rx="14" ry="11" fill={f('epaules')}/>
      {/* chest */}
      <path d="M70 60 Q100 56 130 60 L128 92 Q100 100 72 92 Z" fill={f('pectoraux')}/>
      {/* abs */}
      <rect x="88" y="98" width="24" height="50" rx="6" fill={f('abdos')}/>
      <line x1="100" y1="102" x2="100" y2="146" stroke="rgba(10,10,11,0.10)" strokeWidth="1.5"/>
      <line x1="88"  y1="118" x2="112" y2="118" stroke="rgba(10,10,11,0.10)" strokeWidth="1.5"/>
      <line x1="88"  y1="132" x2="112" y2="132" stroke="rgba(10,10,11,0.10)" strokeWidth="1.5"/>
      {/* obliques */}
      <path d="M82 102 Q76 124 82 148 L88 148 L88 100 Z" fill={f('obliques')}/>
      <path d="M118 102 Q124 124 118 148 L112 148 L112 100 Z" fill={f('obliques')}/>
      {/* biceps */}
      <ellipse cx="60" cy="92" rx="9" ry="22" fill={f('biceps')}/>
      <ellipse cx="140" cy="92" rx="9" ry="22" fill={f('biceps')}/>
      {/* forearms */}
      <ellipse cx="54" cy="135" rx="8" ry="20" fill={f('avant_bras')}/>
      <ellipse cx="146" cy="135" rx="8" ry="20" fill={f('avant_bras')}/>
      {/* quads */}
      <path d="M82 150 Q78 200 82 240 L96 240 L96 150 Z" fill={f('quadriceps')}/>
      <path d="M118 150 Q122 200 118 240 L104 240 L104 150 Z" fill={f('quadriceps')}/>
      {/* calves (front shows shins, but show calves for activation) */}
      <ellipse cx="88" cy="270" rx="8" ry="18" fill={f('mollets')}/>
      <ellipse cx="112" cy="270" rx="8" ry="18" fill={f('mollets')}/>
    </g>
  );

  const back = (
    <g>
      {/* head */}
      <ellipse cx="100" cy="22" rx="14" ry="16" fill="var(--tnf-muscle-rest)"/>
      {/* trapezius */}
      <path d="M75 44 Q100 38 125 44 L122 70 Q100 76 78 70 Z" fill={f('trapezes')}/>
      {/* shoulders rear */}
      <ellipse cx="71" cy="56" rx="12" ry="10" fill={f('epaules')}/>
      <ellipse cx="129" cy="56" rx="12" ry="10" fill={f('epaules')}/>
      {/* lats */}
      <path d="M72 72 Q66 100 78 130 L92 132 L92 70 Z" fill={f('lats')}/>
      <path d="M128 72 Q134 100 122 130 L108 132 L108 70 Z" fill={f('lats')}/>
      {/* upper back */}
      <rect x="86" y="68" width="28" height="56" rx="4" fill={f('dos')}/>
      {/* lower back */}
      <rect x="88" y="124" width="24" height="26" rx="4" fill={f('lombaires')}/>
      {/* triceps */}
      <ellipse cx="60" cy="92" rx="9" ry="22" fill={f('triceps')}/>
      <ellipse cx="140" cy="92" rx="9" ry="22" fill={f('triceps')}/>
      {/* forearms */}
      <ellipse cx="54" cy="135" rx="8" ry="20" fill={f('avant_bras')}/>
      <ellipse cx="146" cy="135" rx="8" ry="20" fill={f('avant_bras')}/>
      {/* glutes */}
      <ellipse cx="88" cy="158" rx="14" ry="10" fill={f('fessiers')}/>
      <ellipse cx="112" cy="158" rx="14" ry="10" fill={f('fessiers')}/>
      {/* hamstrings */}
      <path d="M82 172 Q78 210 82 240 L96 240 L96 170 Z" fill={f('ischios')}/>
      <path d="M118 172 Q122 210 118 240 L104 240 L104 170 Z" fill={f('ischios')}/>
      {/* calves */}
      <ellipse cx="88" cy="270" rx="9" ry="20" fill={f('mollets')}/>
      <ellipse cx="112" cy="270" rx="9" ry="20" fill={f('mollets')}/>
    </g>
  );

  const single = view === 'front' ? front : view === 'back' ? back : null;
  if (single) {
    return (
      <svg viewBox="0 0 200 300" height={height} style={{ display: 'block' }}>
        {single}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 420 300" height={height} style={{ display: 'block' }}>
      <g>{front}</g>
      <g transform="translate(220 0)">{back}</g>
    </svg>
  );
};

// Legend
export const MuscleMapLegend: React.FC = () => (
  <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 8 }}>
    {RAMP.map((c, i) => (
      <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: c }}/>
    ))}
    <div style={{ marginLeft: 8, fontSize: 10, color: 'var(--tnf-fg-4)', fontWeight: 600, letterSpacing: '0.04em' }}>REPOS → PEAK</div>
  </div>
);
