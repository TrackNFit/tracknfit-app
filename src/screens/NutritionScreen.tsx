// src/screens/NutritionScreen.tsx — 4 meals, kcal in/out balance, water, shopping list.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Button, ButtonTonal, IconButton, Progress } from '../components/ui/tnf';
import { IconPlus, IconSparkles, IconChevron } from '../components/ui/icons';
import { t } from '../core/i18n';
import type { MealEntry } from '../core/types';

const MEALS: { key: 'petit_dej' | 'dejeuner' | 'diner' | 'en_cas'; label: string }[] = [
  { key: 'petit_dej', label: 'Petit-déjeuner' },
  { key: 'dejeuner',  label: 'Déjeuner' },
  { key: 'diner',     label: 'Dîner' },
  { key: 'en_cas',    label: 'En-cas' },
];

export const NutritionScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const navigate = useStore((s) => s.navigate);
  const today = new Date().toISOString().slice(0, 10);
  const nutrition = useStore((s) => s.nutrition);
  const logMeal = useStore((s) => s.logMeal);
  const logWater = useStore((s) => s.logWater);
  const premium = useStore((s) => s.user?.premium);
  const openSheet = useStore((s) => s.openSheet);

  const [addingTo, setAddingTo] = React.useState<typeof MEALS[number]['key'] | null>(null);
  const [label, setLabel] = React.useState('');
  const [kcal, setKcal] = React.useState('');

  const day = nutrition[today] || { date: today, meals: [], water_ml: 0, kcal_target: 2400 };
  const kcalIn = day.meals.reduce((n, m) => n + m.kcal, 0);
  const kcalOut = 720;                     // mock — would come from session estimator
  const kcalNet = kcalIn - kcalOut;
  const kcalRem = day.kcal_target - kcalNet;

  const submit = () => {
    if (!label || !kcal || !addingTo) return;
    logMeal({ meal: addingTo, label, kcal: parseInt(kcal) });
    setLabel(''); setKcal(''); setAddingTo(null);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('nutrition.title')} eyebrow={t('nutrition.today')} back={goBack}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Energy balance card */}
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Eyebrow>BILAN ÉNERGÉTIQUE</Eyebrow>
            <div style={{
              fontFamily: 'var(--tnf-font-mono)', fontSize: 12, fontWeight: 600,
              color: kcalRem >= 0 ? 'var(--tnf-success)' : 'var(--tnf-danger)',
            }}>{kcalRem >= 0 ? '+' : ''}{kcalRem} kcal restantes</div>
          </div>
          <div style={{ marginTop: 12, fontFamily: 'var(--tnf-font-mono)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.024em' }}>
            {kcalNet}
            <span style={{ fontSize: 13, color: 'var(--tnf-fg-3)', marginLeft: 6, fontWeight: 500 }}>/ {day.kcal_target} kcal</span>
          </div>
          <div style={{ marginTop: 10 }}>
            <Progress value={Math.max(0, kcalNet)} max={day.kcal_target}/>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10,
            marginTop: 14, paddingTop: 14, borderTop: '0.5px solid var(--tnf-border-1)',
          }}>
            <Stat label={t('nutrition.kcal_in')}  value={kcalIn} unit="kcal" tone="info"/>
            <Stat label={t('nutrition.kcal_out')} value={kcalOut} unit="kcal" tone="success"/>
            <Stat label={t('nutrition.kcal_net')} value={kcalRem} unit="kcal" tone={kcalRem >= 0 ? 'success' : 'danger'}/>
          </div>
        </Card>

        {/* Hydration */}
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Eyebrow>{t('nutrition.water').toUpperCase()}</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13 }}>{(day.water_ml / 1000).toFixed(1)} / 2.5 L</div>
          </div>
          <div style={{ marginTop: 10 }}><Progress value={day.water_ml} max={2500} color="var(--tnf-info)"/></div>
          <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
            {[250, 330, 500].map(ml => (
              <button key={ml} onClick={() => logWater(ml)} className="tnf-press" style={{
                flex: 1, padding: '10px 8px', borderRadius: 10, border: 0,
                background: 'var(--tnf-surface-2)', fontSize: 13, fontWeight: 600,
              }}>+{ml} ml</button>
            ))}
          </div>
        </Card>

        {/* Meals */}
        {MEALS.map(meal => {
          const items = day.meals.filter(m => m.meal === meal.key);
          const tot = items.reduce((n, m) => n + m.kcal, 0);
          return (
            <Card key={meal.key} style={{ padding: 0 }}>
              <div style={{
                padding: '14px 18px 8px', display: 'flex',
                alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{meal.label}</div>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>
                    {tot} kcal
                  </div>
                </div>
                <IconButton aria={t('nutrition.log_meal')} onClick={() => setAddingTo(meal.key)}><IconPlus size={18} stroke={2.5}/></IconButton>
              </div>
              {items.map(m => (
                <div key={m.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 18px',
                  borderTop: '0.5px solid var(--tnf-border-1)',
                }}>
                  <div style={{ fontSize: 14 }}>{m.label}</div>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13, color: 'var(--tnf-fg-3)' }}>{m.kcal} kcal</div>
                </div>
              ))}
              {addingTo === meal.key && (
                <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8, borderTop: '0.5px solid var(--tnf-border-1)' }}>
                  <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder={t('nutrition.meal_label_ph')} style={inputStyle}/>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input value={kcal} onChange={(e) => setKcal(e.target.value)} inputMode="numeric" placeholder={t('nutrition.kcal_ph')} style={{ ...inputStyle, flex: 1 }}/>
                    <Button size="sm" onClick={submit}>{t('common.add')}</Button>
                    <button onClick={() => setAddingTo(null)} style={{ background: 'none', border: 0, fontSize: 13, color: 'var(--tnf-fg-3)' }}>{t('common.cancel')}</button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}

        {/* AI suggestion */}
        <Card style={{
          background: 'var(--tnf-gradient-soft)', boxShadow: 'var(--tnf-ring-accent)',
        }} onClick={() => openSheet('ai_coach')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
              display: 'grid', placeItems: 'center',
            }}><IconSparkles size={18}/></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>+450 kcal recommandés ce soir</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)' }}>Tu as fait pull + cardio aujourd'hui.</div>
            </div>
            <IconChevron size={16} style={{ color: 'var(--tnf-fg-4)' }}/>
          </div>
        </Card>

        {/* Shopping list */}
        <ButtonTonal full onClick={() => premium ? navigate('shopping_list') : openSheet('paywall')}>
          {t('nutrition.shopping_list')}
          {!premium && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)', padding: '2px 6px', borderRadius: 4 }}>PRO</span>}
        </ButtonTonal>
      </div>
    </div>
  );
};

const Stat: React.FC<{ label: string; value: number; unit: string; tone: 'success' | 'danger' | 'info' }>
= ({ label, value, unit, tone }) => (
  <div>
    <Eyebrow style={{ fontSize: 10 }}>{label.toUpperCase()}</Eyebrow>
    <div style={{
      fontFamily: 'var(--tnf-font-mono)', fontSize: 17, fontWeight: 600, marginTop: 4,
      color: tone === 'success' ? 'var(--tnf-success)' : tone === 'danger' ? 'var(--tnf-danger)' : 'var(--tnf-info)',
    }}>{value}<span style={{ fontSize: 10, marginLeft: 2, opacity: 0.6 }}>{unit}</span></div>
  </div>
);

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  background: 'var(--tnf-surface-2)', border: 0, outline: 'none',
  fontFamily: 'var(--tnf-font-sans)', fontSize: 14, color: 'var(--tnf-fg-1)',
};
