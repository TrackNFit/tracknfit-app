// src/screens/HealthScreen.tsx — Injury / pain log.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Button, EmptyState, IconButton, Badge } from '../components/ui/tnf';
import { IconPlus, IconCheck, IconShield } from '../components/ui/icons';
import { t } from '../core/i18n';

export const HealthScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const injuries = useStore((s) => s.injuries);
  const logInjury = useStore((s) => s.logInjury);
  const resolveInjury = useStore((s) => s.resolveInjury);
  const [showForm, setShowForm] = React.useState(false);
  const [zone, setZone] = React.useState('');
  const [pain, setPain] = React.useState(5);

  const active = injuries.filter(i => !i.resolved);
  const history = injuries.filter(i => i.resolved);

  const submit = () => {
    if (!zone.trim()) return;
    logInjury({ zone, pain_level: pain });
    setZone(''); setPain(5); setShowForm(false);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader
        title={t('health.title')}
        eyebrow="SUIVI"
        back={goBack}
        trailing={
          <button onClick={() => setShowForm(true)} className="tnf-press" style={{
            width: 40, height: 40, borderRadius: '50%', border: 0,
            background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
            display: 'grid', placeItems: 'center', boxShadow: 'var(--tnf-shadow-accent)',
          }}><IconPlus size={20} stroke={2.5}/></button>
        }
      />

      <div style={{ padding: '0 20px' }}>
        {showForm && (
          <Card style={{ marginBottom: 14 }}>
            <Eyebrow style={{ marginBottom: 10 }}>NOUVELLE BLESSURE</Eyebrow>
            <input value={zone} onChange={(e) => setZone(e.target.value)} placeholder="Zone (ex : genou droit)" style={{
              width: '100%', padding: '12px 14px', borderRadius: 12,
              background: 'var(--tnf-surface-2)', border: 0, outline: 'none',
              fontFamily: 'var(--tnf-font-sans)', fontSize: 14, color: 'var(--tnf-fg-1)',
            }}/>
            <div style={{ marginTop: 14 }}>
              <Eyebrow style={{ marginBottom: 8 }}>INTENSITÉ · {pain}/10</Eyebrow>
              <input type="range" min={1} max={10} value={pain} onChange={(e) => setPain(parseInt(e.target.value))} style={{ width: '100%' }}/>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <Button full onClick={submit}>{t('common.save')}</Button>
            </div>
          </Card>
        )}

        <Eyebrow style={{ marginBottom: 10 }}>{t('health.active_injuries')} · {active.length}</Eyebrow>
        {active.length === 0 ? (
          <Card style={{ padding: 0 }}>
            <EmptyState
              icon={<IconShield size={24}/>}
              title={t('health.no_injuries')}
              message="Tout va bien. Tu peux signaler une douleur ou blessure à tout moment."
            />
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {active.map(i => (
              <Card key={i.id} style={{ padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontWeight: 700 }}>{i.zone}</div>
                      <Badge tone={i.pain_level >= 7 ? 'danger' : i.pain_level >= 4 ? 'warning' : 'neutral'}>
                        {i.pain_level}/10
                      </Badge>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4 }}>
                      Signalée le {new Date(i.date).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <IconButton aria="Résoudre" onClick={() => resolveInjury(i.id)} size={36}><IconCheck size={16} stroke={2.5}/></IconButton>
                </div>
              </Card>
            ))}
          </div>
        )}

        {history.length > 0 && (
          <>
            <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>{t('health.history')}</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {history.map(i => (
                <Card key={i.id} style={{ padding: 14, opacity: 0.7 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600 }}>{i.zone}</div>
                      <div style={{ fontSize: 12, color: 'var(--tnf-fg-4)' }}>Résolue · {new Date(i.date).toLocaleDateString('fr-FR')}</div>
                    </div>
                    <Badge tone="success">{t('health.resolved')}</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
