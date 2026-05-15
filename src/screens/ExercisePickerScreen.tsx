// src/screens/ExercisePickerScreen.tsx — search + muscle filter + favorites + create custom.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Chip, Button, IconButton, EmptyState } from '../components/ui/tnf';
import { IconSearch, IconClose, IconPlus, IconDumbbell } from '../components/ui/icons';
import { EXERCISES, MUSCLE_FILTERS, MUSCLE_LABEL_FR } from '../data/exercises';
import { t } from '../core/i18n';
import type { Exercise } from '../core/types';

export const ExercisePickerScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const navigate = useStore((s) => s.navigate);
  const session = useStore((s) => s.active_session);
  const addExerciseToSession = useStore((s) => s.addExerciseToSession);
  const [q, setQ] = React.useState('');
  const [muscle, setMuscle] = React.useState('all');
  const [favOnly, setFavOnly] = React.useState(false);

  const exercises = React.useMemo(() => {
    return EXERCISES.filter(ex => {
      if (q && !ex.name_fr.toLowerCase().includes(q.toLowerCase())) return false;
      if (muscle !== 'all' && !ex.primary_muscles.includes(muscle as never) && !ex.secondary_muscles.includes(muscle as never)) return false;
      if (favOnly && !ex.favorite) return false;
      return true;
    });
  }, [q, muscle, favOnly]);

  const handlePick = (ex: Exercise) => {
    addExerciseToSession(ex);
    navigate('active_session');
  };

  const handleConfirm = () => {
    if (session && session.exercises.length > 0) {
      navigate('active_session');
    } else if (exercises[0]) {
      handlePick(exercises[0]);
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <ScreenHeader title={t('session.pick_exercises')} back={goBack}/>

      {/* Search */}
      <div style={{ padding: '0 20px 8px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 14px', borderRadius: 14, background: 'var(--tnf-surface-2)',
        }}>
          <IconSearch size={18} style={{ color: 'var(--tnf-fg-4)' }}/>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Rechercher un exercice…"
            style={{
              flex: 1, border: 0, background: 'transparent', outline: 'none',
              fontFamily: 'var(--tnf-font-sans)', fontSize: 15,
              minWidth: 0,
            }}
          />
          {q && <button onClick={() => setQ('')} style={{ background: 'transparent', border: 0, color: 'var(--tnf-fg-4)' }}><IconClose size={16}/></button>}
        </div>
      </div>

      {/* Muscle filters */}
      <div style={{ padding: '8px 20px 12px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {MUSCLE_FILTERS.map(m => (
            <Chip key={m.id} on={muscle === m.id} onClick={() => setMuscle(m.id)}>{m.label}</Chip>
          ))}
          <Chip on={favOnly} onClick={() => setFavOnly(!favOnly)}>{t('session.favorites')}</Chip>
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        {exercises.length === 0 ? (
          <EmptyState
            icon={<IconDumbbell size={26}/>}
            title="Aucun exercice trouvé"
            message="Essaie un autre filtre ou crée un exercice personnalisé."
            cta={<Button leading={<IconPlus size={16} stroke={2.5}/>}>Créer un exercice</Button>}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {exercises.map(ex => (
              <button key={ex.id} onClick={() => handlePick(ex)} className="tnf-press" style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 14, textAlign: 'left',
                background: 'var(--tnf-surface-1)', border: 0,
                color: 'var(--tnf-fg-1)', boxShadow: 'var(--tnf-shadow-xs)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-3)',
                  display: 'grid', placeItems: 'center',
                }}><IconDumbbell size={18}/></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{ex.name_fr}</div>
                  <div style={{ fontSize: 12, color: 'var(--tnf-fg-4)', marginTop: 2 }}>
                    {ex.primary_muscles.map(m => MUSCLE_LABEL_FR[m]).join(' · ')}
                  </div>
                </div>
                <span style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
                  display: 'grid', placeItems: 'center',
                }}><IconPlus size={16} stroke={2.5}/></span>
              </button>
            ))}
          </div>
        )}
        <div style={{ height: 100 }}/>
      </div>

      {/* Bottom CTA */}
      {session && session.exercises.length > 0 && (
        <div style={{
          padding: '12px 20px calc(var(--tnf-safe-bottom) + 16px)',
          borderTop: '0.5px solid var(--tnf-border-1)',
          background: 'var(--tnf-bg)',
        }}>
          <Button full size="lg" onClick={handleConfirm}>
            Démarrer · {session.exercises.length} exercice{session.exercises.length > 1 ? 's' : ''}
          </Button>
        </div>
      )}
    </div>
  );
};
