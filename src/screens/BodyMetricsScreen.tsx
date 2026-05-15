// src/screens/BodyMetricsScreen.tsx — Dashboard of 11 measurements with sparklines + deltas.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Button, Segmented } from '../components/ui/tnf';
import { Sparkline } from '../components/ui/Sparkline';
import { IconPlus } from '../components/ui/icons';
import { t } from '../core/i18n';

interface MetricRow {
  key: 'weight' | 'body_fat' | 'bmi' | 'neck' | 'shoulders' | 'chest' | 'waist' | 'hips' |
       'biceps_l' | 'biceps_r' | 'forearm_l' | 'forearm_r' | 'thigh_l' | 'thigh_r' | 'calf_l' | 'calf_r';
  group: 'core' | 'torso' | 'arms' | 'legs';
  value: number;
  unit: string;
  delta?: string;
  history: number[];
}

// Mock series (replace with computed from store.body_metrics).
const metrics: MetricRow[] = [
  { key: 'weight',    group: 'core',  value: 82.4, unit: 'kg', delta: '↓ 0.6', history: [85,84,83,83,82.8,82.5,82.4] },
  { key: 'body_fat',  group: 'core',  value: 14.2, unit: '%',  delta: '↓ 0.4', history: [15.2,15.0,14.8,14.6,14.4,14.3,14.2] },
  { key: 'bmi',       group: 'core',  value: 24.3, unit: '',    delta: '↓ 0.2', history: [25.1,24.9,24.7,24.6,24.5,24.4,24.3] },
  { key: 'neck',      group: 'torso', value: 39,   unit: 'cm', delta: '—',    history: [39,39,39,39,39,39,39] },
  { key: 'shoulders', group: 'torso', value: 122,  unit: 'cm', delta: '↑ 0.5',history: [120,120,121,121,121,122,122] },
  { key: 'chest',     group: 'torso', value: 108,  unit: 'cm', delta: '↑ 0.5',history: [105,106,106,107,107,108,108] },
  { key: 'waist',     group: 'torso', value: 82,   unit: 'cm', delta: '↓ 0.5',history: [84,84,83.5,83,82.5,82,82] },
  { key: 'hips',      group: 'torso', value: 98,   unit: 'cm', delta: '—',    history: [98,98,98,98,98,98,98] },
  { key: 'biceps_l',  group: 'arms',  value: 38,   unit: 'cm', delta: '↑ 0.3',history: [37,37,37,37.5,37.5,38,38] },
  { key: 'biceps_r',  group: 'arms',  value: 38.5, unit: 'cm', delta: '↑ 0.5',history: [37,37,37,37.5,38,38.5,38.5] },
  { key: 'forearm_l', group: 'arms',  value: 29,   unit: 'cm', delta: '—',    history: [29,29,29,29,29,29,29] },
  { key: 'forearm_r', group: 'arms',  value: 29.5, unit: 'cm', delta: '—',    history: [29,29,29,29.5,29.5,29.5,29.5] },
  { key: 'thigh_l',   group: 'legs',  value: 60,   unit: 'cm', delta: '↑ 1.0',history: [58,58,59,59,59.5,60,60] },
  { key: 'thigh_r',   group: 'legs',  value: 60.5, unit: 'cm', delta: '↑ 1.0',history: [58,58,59,59.5,60,60,60.5] },
  { key: 'calf_l',    group: 'legs',  value: 39,   unit: 'cm', delta: '—',    history: [39,39,39,39,39,39,39] },
  { key: 'calf_r',    group: 'legs',  value: 39,   unit: 'cm', delta: '—',    history: [39,39,39,39,39,39,39] },
];

const groupLabel: Record<MetricRow['group'], string> = {
  core: 'COMPOSITION', torso: 'BUSTE & TRONC', arms: 'BRAS', legs: 'JAMBES',
};

export const BodyMetricsScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const navigate = useStore((s) => s.navigate);
  const [unit, setUnit] = React.useState<'metric' | 'imperial'>('metric');

  const groups: MetricRow['group'][] = ['core', 'torso', 'arms', 'legs'];

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader
        title={t('body.title')}
        eyebrow="11 MENSURATIONS"
        back={goBack}
        trailing={
          <button onClick={() => navigate('body_metric_input')} className="tnf-press" style={{
            width: 40, height: 40, borderRadius: '50%', border: 0,
            background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
            display: 'grid', placeItems: 'center', boxShadow: 'var(--tnf-shadow-accent)',
          }}><IconPlus size={20} stroke={2.5}/></button>
        }
      />

      <div style={{ padding: '0 20px 14px' }}>
        <Segmented<'metric' | 'imperial'>
          value={unit} onChange={setUnit}
          options={[{ id: 'metric', label: t('body.unit_metric') }, { id: 'imperial', label: t('body.unit_imperial') }]}
        />
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {groups.map(g => (
          <div key={g}>
            <Eyebrow style={{ marginBottom: 10 }}>{groupLabel[g]}</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {metrics.filter(m => m.group === g).map(m => (
                <Card key={m.key} style={{ padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)' }}>{t(`body.${m.key}`)}</div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{m.value}</div>
                        <div style={{ fontSize: 11, color: 'var(--tnf-fg-4)' }}>{m.unit}</div>
                      </div>
                      <div style={{
                        fontFamily: 'var(--tnf-font-mono)', fontSize: 11, marginTop: 2,
                        color: m.delta?.startsWith('↓') && m.key !== 'weight' && m.key !== 'body_fat'
                          ? 'var(--tnf-danger)'
                          : m.delta?.startsWith('↓') ? 'var(--tnf-success)'
                          : m.delta?.startsWith('↑') ? 'var(--tnf-success)'
                          : 'var(--tnf-fg-4)',
                      }}>{m.delta}</div>
                    </div>
                    <div style={{ width: 120 }}>
                      <Sparkline values={m.history} height={40} color="var(--tnf-fg-1)" fill="rgba(10,10,11,0.04)" showLast={false}/>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}

        <Button full size="lg" leading={<IconPlus size={18} stroke={2.5}/>} onClick={() => navigate('body_metric_input')}>
          {t('body.log_update')}
        </Button>
      </div>
    </div>
  );
};
