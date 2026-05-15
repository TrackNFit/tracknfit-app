// src/components/ui/Sparkline.tsx
// Tiny line / bar chart for stat cards. Pure SVG. No deps.

import React from 'react';

export interface SparkProps {
  values: number[];
  color?: string;
  fill?: string;
  height?: number;
  width?: number;
  showLast?: boolean;
}

export const Sparkline: React.FC<SparkProps> = ({
  values, color = 'var(--tnf-brand-red)', fill = 'rgba(255,45,85,0.10)',
  height = 56, width = 200, showLast = true,
}) => {
  if (values.length < 2) return <div style={{ height }} className="tnf-skeleton"/>;
  const max = Math.max(...values), min = Math.min(...values);
  const range = max - min || 1;
  const P = 4;
  const pts = values.map((v, i) => {
    const x = P + (i / (values.length - 1)) * (width - 2*P);
    const y = P + (1 - (v - min) / range) * (height - 2*P);
    return [x, y];
  });
  const path = pts.map((p, i) => i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`).join(' ');
  const area = path + ` L${pts[pts.length-1][0]},${height} L${pts[0][0]},${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none">
      <path d={area} fill={fill}/>
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {showLast && <>
        <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3" fill={color}/>
        <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="6" fill={color} fillOpacity="0.2"/>
      </>}
    </svg>
  );
};

export const Sparkbars: React.FC<{
  values: number[]; highlight?: number; height?: number; color?: string;
}> = ({ values, highlight = -1, height = 44, color = 'var(--tnf-brand-red)' }) => {
  const max = Math.max(...values, 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height }}>
      {values.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v / max) * 100}%`,
          background: i === highlight ? color : 'var(--tnf-surface-3)',
          borderRadius: 3, minHeight: 4,
        }}/>
      ))}
    </div>
  );
};
