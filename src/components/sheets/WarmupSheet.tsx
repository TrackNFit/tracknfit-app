// src/components/sheets/WarmupSheet.tsx — proposes warmup sets before heavy work set.

import React from 'react';
import { useStore } from '../../stores/useStore';
import { BottomSheet, Button, ButtonGhost, Eyebrow } from '../ui/tnf';

interface WarmupPayload { exercise_name: string; target_kg: number; onApply?: () => void; }

export const WarmupSheet: React.FC = () => {
  const sheet = useStore((s) => s.sheet);
  const payload = useStore((s) => s.sheet_payload) as WarmupPayload | undefined;
  const close = useStore((s) => s.closeSheet);
  const open = sheet === 'warmup';

  // Generate a 4-step warmup ramp (40% / 60% / 80% / 90%)
  const target = payload?.target_kg || 100;
  const steps = [
    { pct: 40, reps: 10 },
    { pct: 60, reps: 6 },
    { pct: 80, reps: 4 },
    { pct: 90, reps: 2 },
  ];

  return (
    <BottomSheet open={open} onClose={close} height="auto">
      <div style={{ padding: '6px 24px calc(var(--tnf-safe-bottom) + 18px)' }}>
        <Eyebrow style={{ marginTop: 10 }}>{payload?.exercise_name || 'Exercice'}</Eyebrow>
        <h3 style={{ marginTop: 4 }}>Échauffement recommandé</h3>
        <p className="tnf-body-sm" style={{ color: 'var(--tnf-fg-3)', marginTop: 6 }}>
          4 séries progressives jusqu'à ta charge de travail ({target.toFixed(1)} kg).
        </p>
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 14px', background: 'var(--tnf-surface-2)', borderRadius: 12,
            }}>
              <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13, color: 'var(--tnf-fg-3)' }}>Série {i + 1} · {s.pct}%</div>
              <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 600 }}>
                {(target * s.pct / 100).toFixed(1)} kg × {s.reps}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          <Button full onClick={() => { payload?.onApply?.(); close(); }}>Ajouter à la séance</Button>
          <ButtonGhost full onClick={close}>Ignorer</ButtonGhost>
        </div>
      </div>
    </BottomSheet>
  );
};
