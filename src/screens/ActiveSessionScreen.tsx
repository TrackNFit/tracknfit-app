// src/screens/ActiveSessionScreen.tsx — Live session with all set types,
// inline set editor (RPE / tempo / machine / unilateral / bands / assistance),
// running global chronometer.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Eyebrow, Button, ButtonGhost, ButtonTonal, IconButton } from '../components/ui/tnf';
import { IconChevron, IconMore, IconPlus, IconClose, IconSettings } from '../components/ui/icons';
import { t } from '../core/i18n';
import type { ExerciseLog, WorkoutSet, SetType } from '../core/types';

const SET_TYPES: { id: SetType; label_key: string }[] = [
  { id: 'warmup',     label_key: 'session.set_type_warmup' },
  { id: 'normal',     label_key: 'session.set_type_normal' },
  { id: 'dropset',    label_key: 'session.set_type_dropset' },
  { id: 'superset',   label_key: 'session.set_type_superset' },
  { id: 'giantset',   label_key: 'session.set_type_giantset' },
  { id: 'triset',     label_key: 'session.set_type_triset' },
  { id: 'amrap',      label_key: 'session.set_type_amrap' },
  { id: 'failure',    label_key: 'session.set_type_failure' },
  { id: 'tempo',      label_key: 'session.set_type_tempo' },
  { id: 'paused',     label_key: 'session.set_type_paused' },
  { id: 'unilateral', label_key: 'session.set_type_unilateral' },
  { id: 'timed',      label_key: 'session.set_type_timed' },
  { id: 'circuit',    label_key: 'session.set_type_circuit' },
];

const SET_TAG_COLOR: Record<SetType, { bg: string; fg: string }> = {
  warmup:     { bg: 'var(--tnf-warning-soft)',    fg: 'var(--tnf-warning-fg)' },
  normal:     { bg: 'var(--tnf-surface-2)',       fg: 'var(--tnf-fg-3)' },
  dropset:    { bg: 'var(--tnf-set-dropset-bg)',  fg: 'var(--tnf-set-dropset-fg)' },
  superset:   { bg: 'var(--tnf-set-superset-bg)', fg: 'var(--tnf-set-superset-fg)' },
  giantset:   { bg: 'var(--tnf-set-superset-bg)', fg: 'var(--tnf-set-superset-fg)' },
  triset:     { bg: 'var(--tnf-set-superset-bg)', fg: 'var(--tnf-set-superset-fg)' },
  amrap:      { bg: 'var(--tnf-set-amrap-bg)',    fg: 'var(--tnf-brand-red)' },
  failure:    { bg: 'var(--tnf-set-amrap-bg)',    fg: 'var(--tnf-brand-red)' },
  tempo:      { bg: 'var(--tnf-surface-2)',       fg: 'var(--tnf-fg-1)' },
  paused:     { bg: 'var(--tnf-surface-2)',       fg: 'var(--tnf-fg-1)' },
  unilateral: { bg: 'var(--tnf-surface-2)',       fg: 'var(--tnf-fg-1)' },
  timed:      { bg: 'var(--tnf-set-timed-bg)',    fg: 'var(--tnf-set-timed-fg)' },
  circuit:    { bg: 'var(--tnf-set-timed-bg)',    fg: 'var(--tnf-set-timed-fg)' },
};

function tagLabel(s: SetType): string {
  return t(SET_TYPES.find(x => x.id === s)?.label_key || '').toUpperCase();
}

export const ActiveSessionScreen: React.FC = () => {
  const session = useStore((s) => s.active_session);
  const navigate = useStore((s) => s.navigate);
  const askConfirm = useStore((s) => s.askConfirm);
  const goBack = useStore((s) => s.goBack);
  const abandon = useStore((s) => s.abandonSession);
  const finish = useStore((s) => s.finishSession);
  const addSet = useStore((s) => s.addSet);
  const removeExercise = useStore((s) => s.removeExerciseFromSession);

  const [now, setNow] = React.useState(Date.now());
  const [editingSet, setEditingSet] = React.useState<{ logId: string; setId: string } | null>(null);

  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!session) return null;

  const elapsed = Math.floor((now - session.started_at) / 1000);
  const hh = String(Math.floor(elapsed / 3600)).padStart(2, '0');
  const mm = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  const totalSets = session.exercises.reduce((n, e) => n + e.sets.length, 0);
  const doneSets = session.exercises.reduce((n, e) => n + e.sets.filter(x => x.done).length, 0);
  const volume = session.exercises.reduce((acc, e) =>
    acc + e.sets.reduce((m, set_) => m + (set_.done ? ((set_.weight_kg || 0) * (set_.reps || 0)) : 0), 0), 0,
  );

  const onAbandon = () => askConfirm({
    title: t('session.abandon_title'),
    message: t('session.abandon_sub'),
    confirm_label: t('session.abandon_confirm'),
    cancel_label: t('session.abandon_cancel'),
    destructive: true,
    onConfirm: () => { abandon(); goBack(); },
  });
  const onFinish = () => {
    if (doneSets === 0) {
      askConfirm({
        title: t('session.empty_finish_title'),
        message: t('session.empty_finish_sub'),
        confirm_label: 'OK',
        cancel_label: 'Continuer',
      });
      return;
    }
    const completed = finish();
    if (completed) navigate('session_summary', { id: completed.id });
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: 'var(--tnf-surface-1)' }}>
      {/* Top bar */}
      <div style={{
        padding: 'calc(var(--tnf-safe-top) + 12px) 20px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--tnf-bg)', borderBottom: '0.5px solid var(--tnf-border-1)',
      }}>
        <ButtonGhost size="sm" onClick={onAbandon} leading={<IconChevron size={18} style={{ transform: 'rotate(180deg)' }}/>}>
          Abandonner
        </ButtonGhost>
        <button onClick={onFinish} className="tnf-press" style={{
          background: 'var(--tnf-fg-1)', color: 'var(--tnf-bg)', border: 0,
          padding: '8px 16px', borderRadius: 999, fontWeight: 600, fontSize: 13,
        }}>{t('session.finish')}</button>
      </div>

      <div style={{ padding: '12px 20px', background: 'var(--tnf-bg)' }}>
        <Eyebrow>{session.title.toUpperCase()} · {t('session.in_progress')}</Eyebrow>
        <div className="tnf-timer" style={{ marginTop: 4 }}>{hh}:{mm}:{ss}</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--tnf-fg-3)' }}>
          <div><span style={{ color: 'var(--tnf-fg-1)', fontWeight: 600, fontFamily: 'var(--tnf-font-mono)' }}>{doneSets}/{totalSets}</span> séries</div>
          <div><span style={{ color: 'var(--tnf-fg-1)', fontWeight: 600, fontFamily: 'var(--tnf-font-mono)' }}>{Math.round(volume)}</span> kg volume</div>
        </div>
      </div>

      {/* Exercise list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', paddingBottom: 140 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {session.exercises.map((e) => (
            <ExerciseCard
              key={e.id} log={e}
              onAddSet={(type) => addSet(e.id, type)}
              onEditSet={(setId) => setEditingSet({ logId: e.id, setId })}
              onRemove={() => askConfirm({
                title: t('session.remove_exercise'),
                destructive: true,
                onConfirm: () => removeExercise(e.id),
              })}
            />
          ))}
          <button onClick={() => navigate('exercise_picker')} className="tnf-press" style={{
            padding: 16, border: '1.5px dashed var(--tnf-border-3)',
            background: 'transparent', borderRadius: 18,
            color: 'var(--tnf-fg-2)', fontSize: 14, fontWeight: 600,
            fontFamily: 'var(--tnf-font-sans)',
          }}>+ {t('session.add_exercise')}</button>
        </div>
      </div>

      {/* Inline set editor sheet */}
      {editingSet && (
        <SetEditor
          logId={editingSet.logId}
          setId={editingSet.setId}
          onClose={() => setEditingSet(null)}
        />
      )}
    </div>
  );
};

// ============================================================
// Exercise card
// ============================================================
const ExerciseCard: React.FC<{
  log: ExerciseLog;
  onAddSet: (type?: SetType) => void;
  onEditSet: (setId: string) => void;
  onRemove: () => void;
}> = ({ log, onAddSet, onEditSet, onRemove }) => {
  const updateSet = useStore((s) => s.updateSet);
  const toggleSetDone = useStore((s) => s.toggleSetDone);
  const [showTypes, setShowTypes] = React.useState(false);

  return (
    <div style={{
      background: 'var(--tnf-bg-elevated)', borderRadius: 18,
      boxShadow: 'var(--tnf-shadow-sm)', overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px 8px',
      }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{log.exercise_name}</div>
          <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)', marginTop: 2 }}>
            {t('session.prev')} · 5×5 · 90 kg
          </div>
        </div>
        <button onClick={onRemove} className="tnf-press" style={{
          width: 30, height: 30, borderRadius: '50%', border: 0,
          background: 'transparent', color: 'var(--tnf-fg-4)',
          display: 'grid', placeItems: 'center',
        }}><IconMore size={18}/></button>
      </div>

      {log.sets.map((s, i) => (
        <SetRow key={s.id} idx={i + 1} set={s}
          onUpdate={(p) => updateSet(log.id, s.id, p)}
          onToggle={() => toggleSetDone(log.id, s.id)}
          onTap={() => onEditSet(s.id)}
        />
      ))}

      <div style={{ borderTop: '0.5px solid var(--tnf-border-1)' }}>
        {!showTypes ? (
          <button onClick={() => onAddSet('normal')} onContextMenu={(e) => { e.preventDefault(); setShowTypes(true); }} className="tnf-press" style={{
            width: '100%', padding: '12px', border: 0, background: 'transparent',
            color: 'var(--tnf-brand-red)', fontWeight: 600, fontSize: 13,
            fontFamily: 'var(--tnf-font-sans)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>+ {t('session.add_set')}
            <button onClick={(e) => { e.stopPropagation(); setShowTypes(true); }} style={{
              marginLeft: 8, fontSize: 11, color: 'var(--tnf-fg-3)', background: 'none', border: 0, padding: 0,
            }}>(autre type)</button>
          </button>
        ) : (
          <div style={{ padding: '10px 12px 12px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {SET_TYPES.map(st => (
                <button key={st.id} onClick={() => { onAddSet(st.id); setShowTypes(false); }} className="tnf-press" style={{
                  padding: '6px 10px', borderRadius: 8, border: 0, fontSize: 11,
                  background: SET_TAG_COLOR[st.id].bg, color: SET_TAG_COLOR[st.id].fg,
                  fontWeight: 700, letterSpacing: '0.02em',
                }}>{t(st.label_key).toUpperCase()}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// Set row (inline editing of weight + reps + tap to expand for advanced fields)
// ============================================================
const SetRow: React.FC<{
  idx: number;
  set: WorkoutSet;
  onUpdate: (patch: Partial<WorkoutSet>) => void;
  onToggle: () => void;
  onTap: () => void;
}> = ({ idx, set, onUpdate, onToggle, onTap }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '22px 56px 1fr 1fr 32px',
      alignItems: 'center', gap: 8,
      padding: '10px 18px',
      borderTop: '0.5px solid var(--tnf-border-1)',
      background: set.done ? 'var(--tnf-success-soft)' : 'transparent',
    }}>
      <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--tnf-fg-3)' }}>{idx}</div>
      <button onClick={onTap} className="tnf-press" style={{
        padding: '3px 7px', borderRadius: 6, fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
        ...SET_TAG_COLOR[set.type], border: 0, textAlign: 'center',
      }}>{tagLabel(set.type)}</button>
      <SmallInput
        value={set.weight_kg === null ? '' : String(set.weight_kg)}
        unit="kg"
        placeholder="—"
        onChange={(v) => onUpdate({ weight_kg: v === '' ? null : parseFloat(v.replace(',', '.')) || 0 })}
      />
      <SmallInput
        value={set.reps === null ? '' : String(set.reps)}
        unit={set.type === 'timed' ? 's' : 'reps'}
        placeholder="—"
        onChange={(v) => onUpdate({ reps: v === '' ? null : parseInt(v) || 0 })}
      />
      <button onClick={onToggle} className="tnf-press" style={{
        width: 28, height: 28, borderRadius: '50%', border: 0,
        background: set.done ? 'var(--tnf-success)' : 'var(--tnf-surface-2)',
        color: 'var(--tnf-fg-on-accent)', display: 'grid', placeItems: 'center',
      }}>{set.done && <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="5 12 10 17 19 7"/></svg>}</button>
    </div>
  );
};

const SmallInput: React.FC<{ value: string; unit: string; placeholder: string; onChange: (v: string) => void }>
= ({ value, unit, placeholder, onChange }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      inputMode="decimal"
      placeholder={placeholder}
      style={{
        width: '100%', minWidth: 0,
        background: 'transparent', border: 0, outline: 'none',
        fontFamily: 'var(--tnf-font-mono)', fontSize: 16, fontWeight: 600,
        color: 'var(--tnf-fg-1)', fontVariantNumeric: 'tabular-nums', padding: 0,
      }}
    />
    <span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', fontWeight: 500 }}>{unit}</span>
  </div>
);

// ============================================================
// Advanced set editor — RPE, tempo, machine, unilateral, bands, notes
// ============================================================
const SetEditor: React.FC<{ logId: string; setId: string; onClose: () => void }>
= ({ logId, setId, onClose }) => {
  const session = useStore((s) => s.active_session);
  const updateSet = useStore((s) => s.updateSet);
  const log = session?.exercises.find(e => e.id === logId);
  const set = log?.sets.find(s => s.id === setId);
  if (!set) return null;

  const patch = (p: Partial<WorkoutSet>) => updateSet(logId, setId, p);

  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'var(--tnf-scrim)', zIndex: 70,
      }}/>
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: 'var(--tnf-bg-elevated)', borderRadius: '24px 24px 0 0',
        padding: '12px 24px calc(var(--tnf-safe-bottom) + 24px)',
        boxShadow: 'var(--tnf-shadow-lg)',
        zIndex: 71, maxHeight: '85%', overflowY: 'auto',
        animation: 'tnf-sheet-in 420ms var(--tnf-ease-ios)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2px 0 12px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--tnf-surface-3)' }}/>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3>Détails de la série</h3>
          <IconButton aria="Fermer" onClick={onClose} size={32}><IconClose size={16}/></IconButton>
        </div>

        {/* Type pills */}
        <Eyebrow style={{ marginBottom: 8 }}>TYPE DE SÉRIE</Eyebrow>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
          {SET_TYPES.map(st => {
            const on = set.type === st.id;
            return (
              <button key={st.id} onClick={() => patch({ type: st.id })} className="tnf-press" style={{
                padding: '8px 12px', borderRadius: 999, border: 0, fontSize: 12,
                background: on ? 'var(--tnf-fg-1)' : SET_TAG_COLOR[st.id].bg,
                color: on ? 'var(--tnf-bg)' : SET_TAG_COLOR[st.id].fg,
                fontWeight: 700, letterSpacing: '0.02em',
              }}>{t(st.label_key).toUpperCase()}</button>
            );
          })}
        </div>

        {/* RPE */}
        <Field label="RPE (effort perçu)">
          <Stepper value={set.rpe || 0} min={0} max={10} step={0.5} onChange={(v) => patch({ rpe: v })}/>
        </Field>

        {/* Tempo */}
        <Field label="Tempo (ex : 3-1-1-0)">
          <TextInput value={set.tempo || ''} onChange={(v) => patch({ tempo: v })} placeholder="excentrique-pause-concentrique-pause"/>
        </Field>

        {/* Rest */}
        <Field label="Repos">
          <Stepper value={set.rest_s || 90} min={0} max={600} step={15} onChange={(v) => patch({ rest_s: v })} suffix="s"/>
        </Field>

        {/* Unilateral side */}
        {log?.exercise_name && (
          <Field label="Unilatéral (côté)">
            <div style={{ display: 'flex', gap: 6 }}>
              {(['both', 'L', 'R'] as const).map(side => (
                <button key={side} onClick={() => patch({ side })} className="tnf-press" style={{
                  flex: 1, padding: '10px 12px', borderRadius: 10, border: 0,
                  background: set.side === side ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
                  color: set.side === side ? 'var(--tnf-bg)' : 'var(--tnf-fg-1)',
                  fontWeight: 600, fontSize: 13,
                }}>{side === 'both' ? 'Bilatéral' : side === 'L' ? 'Gauche' : 'Droite'}</button>
              ))}
            </div>
          </Field>
        )}

        {/* Machine setting */}
        <Field label="Réglage machine">
          <TextInput value={set.machine_setting || ''} onChange={(v) => patch({ machine_setting: v })} placeholder="ex : siège cran 4"/>
        </Field>

        {/* Assistance / bands */}
        <Field label="Assistance / élastiques">
          <div style={{ display: 'flex', gap: 8 }}>
            <SmallNum label="kg" value={set.assistance_kg ?? ''} onChange={(v) => patch({ assistance_kg: v === '' ? undefined : parseFloat(v) })}/>
            <div style={{ flex: 1 }}>
              <TextInput value={set.bands || ''} onChange={(v) => patch({ bands: v })} placeholder="ex : rouge + noir"/>
            </div>
          </div>
        </Field>

        {/* Notes */}
        <Field label={t('common.notes')}>
          <TextInput value={set.notes || ''} onChange={(v) => patch({ notes: v })} placeholder="Ressenti, douleur, technique…"/>
        </Field>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <Button full onClick={onClose}>OK</Button>
        </div>
      </div>
    </>
  );
};

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ marginBottom: 14 }}>
    <Eyebrow style={{ marginBottom: 8 }}>{label}</Eyebrow>
    {children}
  </div>
);

const Stepper: React.FC<{ value: number; min: number; max: number; step: number; onChange: (v: number) => void; suffix?: string }>
= ({ value, min, max, step, onChange, suffix }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: 'var(--tnf-surface-2)', borderRadius: 12, padding: 4 }}>
    <button onClick={() => onChange(Math.max(min, value - step))} className="tnf-press" style={{
      width: 36, height: 36, borderRadius: 10, border: 0, background: 'transparent', fontSize: 18, color: 'var(--tnf-fg-1)',
    }}>−</button>
    <div style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--tnf-font-mono)', fontSize: 17, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
      {value}{suffix && <span style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginLeft: 2 }}>{suffix}</span>}
    </div>
    <button onClick={() => onChange(Math.min(max, value + step))} className="tnf-press" style={{
      width: 36, height: 36, borderRadius: 10, border: 0, background: 'transparent', fontSize: 18, color: 'var(--tnf-fg-1)',
    }}>+</button>
  </div>
);

const TextInput: React.FC<{ value: string; onChange: (v: string) => void; placeholder?: string }>
= ({ value, onChange, placeholder }) => (
  <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{
    width: '100%', minWidth: 0, padding: '12px 14px', borderRadius: 12,
    background: 'var(--tnf-surface-2)', border: 0, outline: 'none',
    fontFamily: 'var(--tnf-font-sans)', fontSize: 14, color: 'var(--tnf-fg-1)',
  }}/>
);

const SmallNum: React.FC<{ label: string; value: number | ''; onChange: (v: string) => void }>
= ({ label, value, onChange }) => (
  <div style={{
    display: 'flex', alignItems: 'baseline', gap: 4,
    padding: '12px 14px', borderRadius: 12, background: 'var(--tnf-surface-2)', width: 110,
  }}>
    <input value={value} inputMode="decimal" onChange={(e) => onChange(e.target.value)} style={{
      width: '100%', background: 'transparent', border: 0, outline: 'none',
      fontFamily: 'var(--tnf-font-mono)', fontSize: 14, fontWeight: 600,
      fontVariantNumeric: 'tabular-nums', color: 'var(--tnf-fg-1)',
    }}/>
    <span style={{ fontSize: 11, color: 'var(--tnf-fg-4)' }}>{label}</span>
  </div>
);
