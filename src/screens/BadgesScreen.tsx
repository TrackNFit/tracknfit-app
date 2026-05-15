// src/screens/BadgesScreen.tsx — full badges grid.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Badge } from '../components/ui/tnf';
import { IconFlame, IconSparkles, IconCheck, IconCalendar, IconClock } from '../components/ui/icons';

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  flame: IconFlame, sparkles: IconSparkles, check: IconCheck,
  calendar: IconCalendar, clock: IconClock,
};

export const BadgesScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const badges = useStore((s) => s.badges);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader
        title="Badges"
        eyebrow={`${badges.filter(b => b.unlocked_at).length} / ${badges.length} DÉBLOQUÉS`}
        back={goBack}
      />

      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {badges.map(b => {
          const Icon = ICONS[b.icon] || IconFlame;
          const unlocked = !!b.unlocked_at;
          return (
            <Card key={b.id} style={{
              padding: 18,
              background: unlocked ? 'var(--tnf-surface-1)' : 'var(--tnf-surface-2)',
              opacity: unlocked ? 1 : 0.55,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: unlocked ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-3)',
                display: 'grid', placeItems: 'center', color: 'var(--tnf-fg-on-accent)',
              }}><Icon size={22}/></div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 12 }}>{b.name}</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4, lineHeight: 1.35 }}>
                {b.description}
              </div>
              {b.unlocked_at && (
                <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 10, color: 'var(--tnf-fg-4)', marginTop: 8 }}>
                  Débloqué · {new Date(b.unlocked_at).toLocaleDateString('fr-FR')}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
