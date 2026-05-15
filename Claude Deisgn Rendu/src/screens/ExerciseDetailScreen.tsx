// src/screens/ExerciseDetailScreen.tsx — exercise info + history.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Button, Badge } from '../components/ui/tnf';
import { Sparkline } from '../components/ui/Sparkline';
import { IconFlame } from '../components/ui/icons';
import { EXERCISES, MUSCLE_LABEL_FR } from '../data/exercises';

export const ExerciseDetailScreen: React.FC<{ params?: Record<string, unknown> }> = ({ params }) => {
  const goBack = useStore((s) => s.goBack);
  const id = params?.id as string | undefined;
  const ex = (id && EXERCISES.find(e => e.id === id)) || EXERCISES[0];

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={ex.name_fr} eyebrow={ex.name_en?.toUpperCase()} back={goBack}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{
            aspectRatio: '16/9', background: 'var(--tnf-surface-2)',
            display: 'grid', placeItems: 'center',
            color: 'var(--tnf-fg-4)', fontSize: 12, fontWeight: 600, letterSpacing: '0.04em',
          }}>GIF · ANIMATION</div>
        </Card>

        <Card>
          <Eyebrow style={{ marginBottom: 10 }}>MUSCLES TRAVAILLÉS</Eyebrow>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {ex.primary_muscles.map(m => <Badge key={m} tone="info">{MUSCLE_LABEL_FR[m]}</Badge>)}
            {ex.secondary_muscles.map(m => <Badge key={m} tone="neutral">{MUSCLE_LABEL_FR[m]}</Badge>)}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Eyebrow>PROGRESSION · 1RM EST.</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-success)' }}>↑ 8.5 kg · 90j</div>
          </div>
          <div style={{ marginTop: 14 }}>
            <Sparkline values={[100,102,101,104,103,107,106,108,110,114,116,118.5]}/>
          </div>
        </Card>

        <Card>
          <Eyebrow style={{ marginBottom: 12 }}>HISTORIQUE</Eyebrow>
          {[
            { date: '12 mai', sets: '5×5', kg: '95 kg', pr: false },
            { date: '8 mai',  sets: '5×5', kg: '92.5 kg', pr: true },
            { date: '5 mai',  sets: '5×5', kg: '90 kg', pr: false },
          ].map((h, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 0', borderTop: i === 0 ? 'none' : '0.5px solid var(--tnf-border-1)',
            }}>
              <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)' }}>{h.date}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 14, fontWeight: 600 }}>{h.sets} · {h.kg}</div>
                {h.pr && <Badge tone="pr">PR</Badge>}
              </div>
            </div>
          ))}
        </Card>

        <Button full size="lg" leading={<IconFlame size={16}/>}>Ajouter à la séance</Button>
      </div>
    </div>
  );
};
