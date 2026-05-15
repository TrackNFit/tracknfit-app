// src/components/ui/Skeleton.tsx — placeholder loaders.

import React from 'react';

export const Skeleton: React.FC<{ height?: number | string; width?: number | string; radius?: number; style?: React.CSSProperties }>
= ({ height = 14, width = '100%', radius = 6, style }) => (
  <div className="tnf-skeleton" style={{ height, width, borderRadius: radius, ...style }}/>
);

export const SkeletonCard: React.FC = () => (
  <div className="tnf-card" style={{ background: 'var(--tnf-surface-1)' }}>
    <Skeleton width={80} height={11} radius={4} style={{ marginBottom: 12 }}/>
    <Skeleton width={140} height={26} radius={6} style={{ marginBottom: 10 }}/>
    <Skeleton height={44} radius={8}/>
  </div>
);

export const SkeletonRow: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--tnf-surface-1)', borderRadius: 14, marginBottom: 8 }}>
    <Skeleton width={40} height={40} radius={10}/>
    <div style={{ flex: 1 }}>
      <Skeleton width="60%" height={12} radius={4} style={{ marginBottom: 6 }}/>
      <Skeleton width="40%" height={10} radius={4}/>
    </div>
  </div>
);
