// src/screens/SessionTypeScreen.tsx — picks session type, optionally a template.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow } from '../components/ui/tnf';
import { IconChevron } from '../components/ui/icons';
import { t } from '../core/i18n';
import type { SessionType } from '../core/types';

const types: { id: SessionType; key: string; color: string }[] = [
  { id: 'push',     key: 'session.type_push',     color: 'var(--tnf-sess-push)' },
  { id: 'pull',     key: 'session.type_pull',     color: 'var(--tnf-sess-pull)' },
  { id: 'legs',     key: 'session.type_legs',     color: 'var(--tnf-sess-legs)' },
  { id: 'upper',    key: 'session.type_upper',    color: 'var(--tnf-sess-upper)' },
  { id: 'lower',    key: 'session.type_lower',    color: 'var(--tnf-sess-lower)' },
  { id: 'cardio',   key: 'session.type_cardio',   color: 'var(--tnf-sess-cardio)' },
  { id: 'mobility', key: 'session.type_mobility', color: 'var(--tnf-sess-mobility)' },
  { id: 'custom',   key: 'session.type_custom',   color: 'var(--tnf-fg-3)' },
];

export const SessionTypeScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const startSession = useStore((s) => s.startSession);
  const navigate = useStore((s) => s.navigate);

  const pick = (id: SessionType) => {
    startSession(id);
    navigate('exercise_picker');
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('session.choose_type')} eyebrow="NOUVELLE SÉANCE" back={goBack}/>
      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {types.map(tp => (
          <button key={tp.id} onClick={() => pick(tp.id)} className="tnf-press" style={{
            padding: 20, borderRadius: 18, textAlign: 'left',
            background: 'var(--tnf-surface-1)', border: 0,
            boxShadow: 'var(--tnf-shadow-sm)',
            display: 'flex', flexDirection: 'column', gap: 16,
            color: 'var(--tnf-fg-1)',
          }}>
            <div style={{ width: 32, height: 4, borderRadius: 2, background: tp.color }}/>
            <div>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.018em' }}>{t(tp.key)}</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4 }}>~45 min · 4-6 exos</div>
            </div>
          </button>
        ))}
      </div>

      <div style={{ padding: '24px 20px 0' }}>
        <Eyebrow style={{ marginBottom: 10 }}>MES MODÈLES</Eyebrow>
        {[
          { name: 'Pull · jour de force', meta: '6 exercices · dernière utilisation hier' },
          { name: 'Cardio HIIT · 30 min', meta: '5 blocs · 4 fois ce mois-ci' },
        ].map((m) => (
          <Card key={m.name} onClick={() => pick('custom')} style={{ padding: 14, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>{m.meta}</div>
              </div>
              <IconChevron size={16} style={{ color: 'var(--tnf-fg-5)' }}/>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
