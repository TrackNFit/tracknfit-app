// SessionScreen.jsx — Active session: exercise list, set rows, rest timer.

function SetRow({ idx, tag, kg, reps, done, onToggle }) {
  const tagStyles = {
    WARM: { background: 'var(--tnf-warning-soft)', color: '#A56000' },
    SET:  { background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-3)' },
    DROP: { background: 'rgba(94,92,230,0.12)', color: '#3F3DC4' },
    AMRAP:{ background: 'rgba(10,132,255,0.10)', color: '#0260C8' },
  };
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '24px 56px 1fr 1fr 32px',
      alignItems: 'center', gap: 10,
      padding: '10px 18px',
      borderTop: '0.5px solid rgba(10,10,11,0.06)',
      background: done ? 'rgba(52,199,89,0.05)' : 'transparent',
    }}>
      <div style={{
        fontFamily: 'var(--tnf-font-mono)', fontSize: 13,
        fontWeight: 600, color: 'var(--tnf-fg-3)',
      }}>{idx}</div>
      <span style={{
        padding: '3px 7px', borderRadius: 6, fontSize: 10,
        fontWeight: 700, letterSpacing: '0.04em', textAlign: 'center',
        ...tagStyles[tag],
      }}>{tag}</span>
      <div style={{
        fontFamily: 'var(--tnf-font-mono)', fontSize: 16, fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
      }}>{kg}<span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', marginLeft: 3, fontWeight: 500 }}>kg</span></div>
      <div style={{
        fontFamily: 'var(--tnf-font-mono)', fontSize: 16, fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
      }}>{reps}<span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', marginLeft: 3, fontWeight: 500 }}>reps</span></div>
      <button onClick={onToggle} style={{
        width: 28, height: 28, borderRadius: '50%', border: 0,
        background: done ? '#34C759' : 'var(--tnf-surface-2)',
        color: '#fff', display: 'grid', placeItems: 'center', cursor: 'pointer',
      }}>
        {done && <IconCheck size={16} stroke={3}/>}
      </button>
    </div>
  );
}

function ExerciseCard({ name, prev, sets, onToggleSet, onAddSet }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 18,
      boxShadow: '0 4px 16px rgba(10,10,11,0.05)',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px 10px',
      }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{name}</div>
          <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)', marginTop: 2 }}>
            prev · {prev}
          </div>
        </div>
        <button style={{
          width: 28, height: 28, borderRadius: '50%', border: 0,
          background: 'transparent', color: 'var(--tnf-fg-4)',
          display: 'grid', placeItems: 'center',
        }}><IconMore size={18}/></button>
      </div>
      {sets.map((s, i) => (
        <SetRow key={i} idx={i+1} {...s} onToggle={() => onToggleSet(i)} />
      ))}
      <button onClick={onAddSet} style={{
        width: '100%', padding: '12px', border: 0, background: 'transparent',
        color: 'var(--tnf-brand-red)', fontWeight: 600, fontSize: 13,
        borderTop: '0.5px solid rgba(10,10,11,0.06)', cursor: 'pointer',
        fontFamily: 'var(--tnf-font-sans)',
      }}>+ Add set</button>
    </div>
  );
}

function RestPill() {
  return (
    <div style={{
      position: 'absolute',
      left: '50%', transform: 'translateX(-50%)',
      bottom: 'calc(env(safe-area-inset-bottom, 0px) + 110px)',
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '8px 18px 8px 8px',
      borderRadius: 999,
      background: 'rgba(10,10,11,0.92)',
      backdropFilter: 'blur(20px)',
      color: '#fff',
      boxShadow: '0 14px 36px rgba(10,10,11,0.30)',
      zIndex: 25,
    }}>
      <div style={{ position: 'relative', width: 36, height: 36 }}>
        <svg viewBox="0 0 36 36" width="36" height="36" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="18" cy="18" r="15" stroke="rgba(255,255,255,0.15)" strokeWidth="3" fill="none"/>
          <circle cx="18" cy="18" r="15" stroke="url(#g-rest)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="94" strokeDashoffset="32"/>
          <defs><linearGradient id="g-rest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF2D55"/><stop offset="1" stopColor="#FF8A1A"/></linearGradient></defs>
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Rest</div>
        <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>01:08</div>
      </div>
    </div>
  );
}

function SessionScreen({ onFinish }) {
  const [exercises, setExercises] = React.useState([
    { name: 'Deadlift', prev: '5×5 · 130 kg', sets: [
      { tag: 'WARM', kg: '70.0', reps: 8, done: true },
      { tag: 'WARM', kg: '100.0', reps: 5, done: true },
      { tag: 'SET',  kg: '132.5', reps: 5, done: true },
      { tag: 'SET',  kg: '132.5', reps: 5, done: false },
    ]},
    { name: 'Pull-up', prev: '4×8 · BW', sets: [
      { tag: 'SET', kg: '0.0', reps: 8, done: true },
      { tag: 'SET', kg: '0.0', reps: 8, done: false },
      { tag: 'AMRAP', kg: '0.0', reps: '—', done: false },
    ]},
  ]);

  const toggle = (ei, si) => setExercises(es => es.map((e, i) =>
    i !== ei ? e : { ...e, sets: e.sets.map((s, j) => j !== si ? s : { ...s, done: !s.done })}
  ));
  const addSet = (ei) => setExercises(es => es.map((e, i) =>
    i !== ei ? e : { ...e, sets: [...e.sets, { tag: 'SET', kg: e.sets.at(-1)?.kg || '0.0', reps: 5, done: false }] }
  ));

  const totalSets = exercises.reduce((n, e) => n + e.sets.length, 0);
  const doneSets = exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0);
  const volume = exercises.reduce((n, e) => n + e.sets.reduce((m, s) => m + (s.done ? (parseFloat(s.kg) || 0) * (parseInt(s.reps) || 0) : 0), 0), 0);

  return (
    <div style={{ paddingBottom: 220, background: '#FAFAFB', minHeight: '100%' }}>
      {/* Header / timer */}
      <div style={{ padding: '8px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button style={{
          background: 'transparent', border: 0, color: 'var(--tnf-fg-1)', padding: 0,
          display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600, fontSize: 15,
        }}><IconChevron size={20} style={{ transform: 'rotate(180deg)' }}/> Back</button>
        <button onClick={onFinish} style={{
          background: 'var(--tnf-fg-1)', color: '#fff', border: 0,
          padding: '8px 16px', borderRadius: 999, fontWeight: 600, fontSize: 13,
        }}>Finish</button>
      </div>

      <div style={{ padding: '0 20px 12px' }}>
        <TnfEyebrow>PULL · IN PROGRESS</TnfEyebrow>
        <div style={{
          fontFamily: 'var(--tnf-font-mono)', fontSize: 44, fontWeight: 600,
          letterSpacing: '-0.03em', lineHeight: 1, marginTop: 4,
        }}>00:24:18</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--tnf-fg-3)' }}>
          <div><span style={{ color: 'var(--tnf-fg-1)', fontWeight: 600, fontFamily: 'var(--tnf-font-mono)' }}>{doneSets}/{totalSets}</span> sets</div>
          <div><span style={{ color: 'var(--tnf-fg-1)', fontWeight: 600, fontFamily: 'var(--tnf-font-mono)' }}>{volume.toFixed(0)}</span> kg volume</div>
        </div>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {exercises.map((ex, i) => (
          <ExerciseCard
            key={i}
            name={ex.name}
            prev={ex.prev}
            sets={ex.sets}
            onToggleSet={(si) => toggle(i, si)}
            onAddSet={() => addSet(i)}
          />
        ))}
        <button style={{
          width: '100%', padding: 16, border: '1.5px dashed rgba(10,10,11,0.15)',
          background: 'transparent', borderRadius: 18,
          color: 'var(--tnf-fg-2)', fontSize: 14, fontWeight: 600,
          fontFamily: 'var(--tnf-font-sans)',
        }}>+ Add exercise</button>
      </div>

      <RestPill />
    </div>
  );
}

Object.assign(window, { SessionScreen, ExerciseCard, SetRow, RestPill });
