// src/screens/ShoppingListScreen.tsx — Premium feature. AI-generated shopping list.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Button } from '../components/ui/tnf';
import { IconCheck } from '../components/ui/icons';

const SECTIONS = [
  { title: 'Protéines', items: ['Poulet · 1.4 kg', 'Œufs · 24', 'Saumon · 600 g', 'Thon · 4 boîtes'] },
  { title: 'Glucides', items: ['Riz basmati · 1 kg', 'Patates douces · 1.5 kg', 'Flocons d\'avoine · 500 g'] },
  { title: 'Légumes & fruits', items: ['Brocoli', 'Épinards', 'Bananes · 8', 'Myrtilles · 250 g', 'Avocats · 4'] },
  { title: 'Lipides & extras', items: ['Amandes · 200 g', 'Huile d\'olive', 'Beurre de cacahuète'] },
];

export const ShoppingListScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const [checked, setChecked] = React.useState<Set<string>>(new Set());

  const toggle = (item: string) => {
    const next = new Set(checked);
    next.has(item) ? next.delete(item) : next.add(item);
    setChecked(next);
  };

  const total = SECTIONS.reduce((n, s) => n + s.items.length, 0);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title="Liste de courses" eyebrow={`SEMAINE · ${checked.size}/${total}`} back={goBack}/>
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {SECTIONS.map(s => (
          <div key={s.title}>
            <Eyebrow style={{ marginBottom: 10 }}>{s.title.toUpperCase()}</Eyebrow>
            <Card style={{ padding: 0 }}>
              {s.items.map((it, i) => {
                const on = checked.has(it);
                return (
                  <button key={it} onClick={() => toggle(it)} className="tnf-press" style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                    padding: '14px 18px', background: 'transparent', border: 0, textAlign: 'left',
                    borderTop: i === 0 ? 'none' : '0.5px solid var(--tnf-border-1)',
                    color: on ? 'var(--tnf-fg-4)' : 'var(--tnf-fg-1)',
                    textDecoration: on ? 'line-through' : 'none',
                  }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6,
                      background: on ? 'var(--tnf-success)' : 'transparent',
                      border: on ? '0' : '1.5px solid var(--tnf-fg-5)',
                      display: 'grid', placeItems: 'center', color: 'var(--tnf-fg-on-accent)',
                    }}>{on && <IconCheck size={14} stroke={3}/>}</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{it}</div>
                  </button>
                );
              })}
            </Card>
          </div>
        ))}
        <Button full size="lg">Régénérer pour la semaine prochaine</Button>
      </div>
    </div>
  );
};
