// src/components/sheets/PaywallSheet.tsx — Monthly / Annual / Lifetime.

import React from 'react';
import { useStore } from '../../stores/useStore';
import { BottomSheet, Button, Eyebrow, IconButton } from '../ui/tnf';
import { IconClose, IconCheck, IconSparkles } from '../ui/icons';
import { t } from '../../core/i18n';
import type { PaywallPlan } from '../../core/types';

const plans: { id: PaywallPlan; key: string; price: string; per_key: string; note_key?: string }[] = [
  { id: 'monthly',  key: 'paywall.plan_monthly',  price: '€9.99',  per_key: 'paywall.per_month' },
  { id: 'annual',   key: 'paywall.plan_annual',   price: '€59.99', per_key: 'paywall.per_year',  note_key: 'paywall.save_50' },
  { id: 'lifetime', key: 'paywall.plan_lifetime', price: '€199',   per_key: 'paywall.one_time',  note_key: 'paywall.best_value' },
];

export const PaywallSheet: React.FC = () => {
  const sheet = useStore((s) => s.sheet);
  const close = useStore((s) => s.closeSheet);
  const setPremium = useStore((s) => s.setPremium);
  const [plan, setPlan] = React.useState<PaywallPlan>('annual');
  const open = sheet === 'paywall';

  const current = plans.find(p => p.id === plan)!;

  const features = [
    t('paywall.feature_1'),
    t('paywall.feature_2'),
    t('paywall.feature_3'),
    t('paywall.feature_4'),
    t('paywall.feature_5'),
    t('paywall.feature_6'),
  ];

  return (
    <BottomSheet open={open} onClose={close} fullScreen>
      <div style={{
        flex: 1, overflowY: 'auto', background: '#0A0A0B', color: '#fff',
      }}>
        <div style={{
          paddingTop: 'calc(var(--tnf-safe-top) + 12px)',
          padding: 'calc(var(--tnf-safe-top) + 12px) 20px 8px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div/>
          <IconButton onClick={close} aria="Fermer" style={{ background: 'rgba(255,255,255,0.10)', color: '#fff' }}><IconClose size={16}/></IconButton>
        </div>

        <div style={{ padding: '12px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <IconSparkles size={20} style={{ color: '#FF8A1A' }}/>
            <Eyebrow dark>TRACKNFIT PRO</Eyebrow>
          </div>
          <div style={{
            fontSize: 34, fontWeight: 800, marginTop: 12,
            letterSpacing: '-0.030em', lineHeight: 1.06,
          }}>
            {t('paywall.title').split(' ').slice(0, -1).join(' ')}{' '}
            <span style={{
              background: 'var(--tnf-gradient-perf)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>{t('paywall.title').split(' ').slice(-1)[0]}</span>
          </div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 10, lineHeight: 1.45 }}>
            {t('paywall.sub')}
          </div>

          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.10)', display: 'grid', placeItems: 'center', color: '#FF8A1A',
                }}><IconCheck size={14} stroke={2.5}/></div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.92)' }}>{f}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {plans.map(p => {
              const on = plan === p.id;
              return (
                <button key={p.id} onClick={() => setPlan(p.id)} className="tnf-press" style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px', borderRadius: 14, textAlign: 'left',
                  background: on ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: on ? '1.5px solid #FF2D55' : '1.5px solid rgba(255,255,255,0.10)',
                  color: '#fff', fontFamily: 'var(--tnf-font-sans)',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: on ? '0' : '1.5px solid rgba(255,255,255,0.30)',
                    background: on ? 'var(--tnf-brand-red)' : 'transparent',
                    display: 'grid', placeItems: 'center',
                  }}>{on && <IconCheck size={14} stroke={3}/>}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{t(p.key)}</div>
                    {p.note_key && <div style={{ fontSize: 11, color: '#FF8A1A', fontWeight: 600, marginTop: 2 }}>{t(p.note_key)}</div>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 17, fontWeight: 600 }}>{p.price}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{t(p.per_key)}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ height: 24 }}/>
        </div>
      </div>

      <div style={{
        padding: '14px 20px calc(var(--tnf-safe-bottom) + 14px)',
        background: 'linear-gradient(180deg, rgba(10,10,11,0) 0%, #0A0A0B 30%)',
      }}>
        <Button full size="lg" onClick={() => { setPremium(true); close(); }}>
          {t('paywall.cta', { price: current.price })}
        </Button>
        <div style={{
          textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.5)',
          marginTop: 10,
        }}>{t('paywall.footer')}</div>
      </div>
    </BottomSheet>
  );
};
