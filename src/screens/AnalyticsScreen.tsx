// src/screens/AnalyticsScreen.tsx — 5 tabs: Force / Cardio / Poids / Photos / Amis.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Card, Eyebrow, Chip, Badge } from '../components/ui/tnf';
import { Sparkline, Sparkbars } from '../components/ui/Sparkline';
import { IconChevron } from '../components/ui/icons';
import { t } from '../core/i18n';

type Tab = 'strength' | 'cardio' | 'weight' | 'photos' | 'friends';

export const AnalyticsScreen: React.FC = () => {
  const [tab, setTab] = React.useState<Tab>('strength');
  const navigate = useStore((s) => s.navigate);

  return (
    <div style={{
      position: 'absolute', inset: 0, overflowY: 'auto',
      paddingBottom: 'calc(var(--tnf-tabbar-h) + var(--tnf-tabbar-bottom) + 24px)',
    }}>
      <div style={{
        padding: 'var(--tnf-header-top) 20px 14px',
      }}>
        <Eyebrow>90 DERNIERS JOURS</Eyebrow>
        <h1 style={{ marginTop: 6 }}>{t('analytics.title')}</h1>
      </div>

      <div style={{ padding: '0 20px 14px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <Chip on={tab === 'strength'} onClick={() => setTab('strength')}>{t('analytics.tab_strength')}</Chip>
          <Chip on={tab === 'cardio'}   onClick={() => setTab('cardio')}>{t('analytics.tab_cardio')}</Chip>
          <Chip on={tab === 'weight'}   onClick={() => setTab('weight')}>{t('analytics.tab_weight')}</Chip>
          <Chip on={tab === 'photos'}   onClick={() => setTab('photos')}>{t('analytics.tab_photos')}</Chip>
          <Chip on={tab === 'friends'}  onClick={() => setTab('friends')}>{t('analytics.tab_friends')}</Chip>
        </div>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {tab === 'strength' && <StrengthView/>}
        {tab === 'cardio'   && <CardioView/>}
        {tab === 'weight'   && <WeightView/>}
        {tab === 'photos'   && <PhotosTeaser onOpen={() => navigate('photos')}/>}
        {tab === 'friends'  && <FriendsTeaser onOpen={() => navigate('social')}/>}
      </div>
    </div>
  );
};

const StrengthView: React.FC = () => (
  <>
    <Card>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <Eyebrow>{t('analytics.bench_1rm')}</Eyebrow>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 600, fontSize: 32, letterSpacing: '-0.024em', lineHeight: 1 }}>118.5</div>
            <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)' }}>kg</div>
          </div>
          <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-success)', marginTop: 4 }}>↑ 8.5 kg · 90j</div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {['1M', '3M', '1A', 'Tout'].map((p, i) => (
            <button key={p} style={{
              padding: '4px 10px', borderRadius: 8, border: 0, fontSize: 11, fontWeight: 600,
              background: i === 1 ? 'var(--tnf-fg-1)' : 'transparent',
              color: i === 1 ? 'var(--tnf-bg)' : 'var(--tnf-fg-3)',
            }}>{p}</button>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Sparkline values={[108,110,109,112,111,113,115,114,117,116,118,118.5]} height={120}/>
      </div>
    </Card>

    <Card>
      <Eyebrow style={{ marginBottom: 14 }}>{t('analytics.volume_by_muscle')}</Eyebrow>
      {[
        { name: 'Pectoraux', pct: 92, value: '12 420 kg' },
        { name: 'Dos',       pct: 88, value: '11 800 kg' },
        { name: 'Quadriceps',pct: 75, value:  '9 980 kg' },
        { name: 'Épaules',   pct: 60, value:  '8 040 kg' },
        { name: 'Triceps',   pct: 55, value:  '7 320 kg' },
        { name: 'Biceps',    pct: 40, value:  '5 280 kg' },
      ].map(m => (
        <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
          <div style={{ width: 90, fontSize: 13, fontWeight: 500 }}>{m.name}</div>
          <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--tnf-surface-2)', overflow: 'hidden' }}>
            <div style={{ width: `${m.pct}%`, height: '100%', background: 'var(--tnf-gradient-perf)', borderRadius: 4 }}/>
          </div>
          <div style={{ width: 70, textAlign: 'right', fontFamily: 'var(--tnf-font-mono)', fontSize: 11, color: 'var(--tnf-fg-3)' }}>{m.value}</div>
        </div>
      ))}
    </Card>

    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Eyebrow>{t('analytics.pr_streak')}</Eyebrow>
        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)' }}>12 au total</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 56, marginTop: 14 }}>
        {[0,0,1,0,0,2,0,0,1,0,1,0,0,2,1,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0].map((n, i) => (
          <div key={i} style={{
            flex: 1, minHeight: 4, borderRadius: 2,
            height: `${(n / 2) * 100 + 8}%`,
            background: n === 0 ? 'var(--tnf-surface-3)' : 'var(--tnf-gradient-perf)',
            opacity: n === 0 ? 0.5 : 1,
          }}/>
        ))}
      </div>
    </Card>
  </>
);

const CardioView: React.FC = () => (
  <>
    <Card>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <Eyebrow>FC MOYENNE · 7J</Eyebrow>
          <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 600, fontSize: 32, letterSpacing: '-0.024em', marginTop: 4 }}>142<span style={{ fontSize: 13, color: 'var(--tnf-fg-3)', marginLeft: 4 }}>bpm</span></div>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Sparkline values={[120,125,140,138,145,142,142]} height={100} color="var(--tnf-info)" fill="rgba(10,132,255,0.10)"/>
      </div>
    </Card>
    <Card>
      <Eyebrow>DISTANCE · 30J</Eyebrow>
      <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 600, fontSize: 24, marginTop: 4 }}>42.3<span style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginLeft: 4 }}>km</span></div>
      <div style={{ marginTop: 12 }}>
        <Sparkbars values={[4,2,0,6,3,5,4,7,3,2,4,5,6,3,8,4,5,2,4,7,6,3,5,4,2,6,3,5,4,4]} highlight={29} color="var(--tnf-info)"/>
      </div>
    </Card>
  </>
);

const WeightView: React.FC = () => (
  <Card>
    <Eyebrow>POIDS · 90J</Eyebrow>
    <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 600, fontSize: 32, marginTop: 4 }}>82.4<span style={{ fontSize: 13, color: 'var(--tnf-fg-3)', marginLeft: 4 }}>kg</span></div>
    <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-success)', marginTop: 4 }}>↓ 2.6 kg</div>
    <div style={{ marginTop: 12 }}>
      <Sparkline values={[85,84.8,84.5,84.2,83.8,83.5,83.2,83,82.8,82.5,82.4]} height={120} color="var(--tnf-success)" fill="rgba(52,199,89,0.08)"/>
    </div>
  </Card>
);

const PhotosTeaser: React.FC<{ onOpen: () => void }> = ({ onOpen }) => (
  <Card onClick={onOpen}>
    <Eyebrow>PHOTOS DE PROGRESSION</Eyebrow>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 12 }}>
      {[0,1,2].map(i => <div key={i} style={{ aspectRatio: '3/4', borderRadius: 10, background: 'var(--tnf-surface-3)' }}/>)}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
      <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)' }}>3 photos · 30 derniers jours</div>
      <IconChevron size={16} style={{ color: 'var(--tnf-fg-4)' }}/>
    </div>
  </Card>
);

const FriendsTeaser: React.FC<{ onOpen: () => void }> = ({ onOpen }) => (
  <Card onClick={onOpen}>
    <Eyebrow style={{ marginBottom: 10 }}>CLASSEMENT · SEMAINE</Eyebrow>
    {[
      { name: 'Léa',     vol: '28 640 kg', pos: 1 },
      { name: 'Toi',     vol: '26 800 kg', pos: 2, you: true },
      { name: 'Maxime',  vol: '25 100 kg', pos: 3 },
    ].map((r) => (
      <div key={r.name} style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '8px 0', borderTop: r.pos === 1 ? 'none' : '0.5px solid var(--tnf-border-1)',
      }}>
        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 700, color: 'var(--tnf-fg-4)', width: 18 }}>{r.pos}</div>
        <div style={{ flex: 1, fontWeight: 600 }}>{r.name}{r.you && <span style={{ color: 'var(--tnf-fg-4)', fontWeight: 500 }}> · toi</span>}</div>
        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13, color: 'var(--tnf-fg-2)' }}>{r.vol}</div>
      </div>
    ))}
  </Card>
);
