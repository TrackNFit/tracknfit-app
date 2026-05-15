// src/screens/BodyMetricInputScreen.tsx — Big numeric input with metric picker.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Button, Eyebrow, BigNumberInput, Segmented } from '../components/ui/tnf';
import { t } from '../core/i18n';

const METRICS = [
  { key: 'weight',    unit: 'kg' },
  { key: 'body_fat',  unit: '%' },
  { key: 'neck',      unit: 'cm' },
  { key: 'shoulders', unit: 'cm' },
  { key: 'chest',     unit: 'cm' },
  { key: 'waist',     unit: 'cm' },
  { key: 'hips',      unit: 'cm' },
  { key: 'biceps_l',  unit: 'cm' }, { key: 'biceps_r',  unit: 'cm' },
  { key: 'forearm_l', unit: 'cm' }, { key: 'forearm_r', unit: 'cm' },
  { key: 'thigh_l',   unit: 'cm' }, { key: 'thigh_r',   unit: 'cm' },
  { key: 'calf_l',    unit: 'cm' }, { key: 'calf_r',    unit: 'cm' },
] as const;

export const BodyMetricInputScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const logBodyMetric = useStore((s) => s.logBodyMetric);
  const [active, setActive] = React.useState<typeof METRICS[number]['key']>('weight');
  const [value, setValue] = React.useState('82.4');
  const current = METRICS.find(m => m.key === active)!;

  const save = () => {
    const patch: Record<string, number | undefined> = {};
    patch[`${active}${current.unit === 'cm' ? '_cm' : current.unit === 'kg' ? '_kg' : '_pct'}`] = parseFloat(value.replace(',', '.'));
    logBodyMetric(patch as never);
    goBack();
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <ScreenHeader title="Nouvelle mesure" eyebrow="MENSURATIONS" back={goBack}/>

      <div style={{ padding: '8px 20px 14px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {METRICS.map(m => (
            <button key={m.key} onClick={() => setActive(m.key)} className="tnf-press" style={{
              padding: '8px 14px', borderRadius: 10, border: 0,
              background: active === m.key ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
              color: active === m.key ? 'var(--tnf-bg)' : 'var(--tnf-fg-2)',
              fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap',
            }}>{t(`body.${m.key}`)}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, padding: '24px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
        <Eyebrow style={{ textAlign: 'center' }}>{t(`body.${active}`).toUpperCase()}</Eyebrow>
        <BigNumberInput value={value} onChange={setValue} unit={current.unit}/>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--tnf-fg-4)' }}>
          Dernière saisie · il y a 3 jours
        </div>
      </div>

      <div style={{ padding: '12px 20px calc(var(--tnf-safe-bottom) + 16px)' }}>
        <Button full size="lg" onClick={save}>{t('common.save')}</Button>
      </div>
    </div>
  );
};
