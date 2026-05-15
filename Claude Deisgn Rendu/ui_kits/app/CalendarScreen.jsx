// CalendarScreen.jsx — month view + session list.

function CalendarScreen() {
  const today = 15;
  const sessions = { 1: 'P', 3: 'L', 5: 'C', 8: 'P', 10: 'L', 12: 'U', 14: 'P', 15: 'L' };
  const colors = {
    P: 'var(--tnf-brand-red)',
    L: '#FF8A1A',
    C: '#0A84FF',
    U: '#5E5CE6',
  };
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const dow = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const offset = 4; // May 1 2026 is Fri-ish; for display

  return (
    <div style={{ paddingBottom: 120 }}>
      <TnfScreenHeader
        eyebrow="MAY 2026"
        title="Calendar"
        trailing={
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={{
              width: 36, height: 36, borderRadius: '50%', border: 0,
              background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center',
            }}><IconChevron size={16} style={{ transform: 'rotate(180deg)' }}/></button>
            <button style={{
              width: 36, height: 36, borderRadius: '50%', border: 0,
              background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center',
            }}><IconChevron size={16}/></button>
          </div>
        }
      />

      <div style={{ padding: '0 20px' }}>
        <TnfCard style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 8 }}>
            {dow.map((d, i) => (
              <div key={i} style={{
                textAlign: 'center', fontSize: 11, fontWeight: 600,
                color: 'var(--tnf-fg-4)', letterSpacing: '0.04em',
              }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {Array.from({ length: offset }).map((_, i) => <div key={'e' + i}/>)}
            {days.map((d) => {
              const s = sessions[d];
              const isToday = d === today;
              return (
                <div key={d} style={{
                  aspectRatio: '1', borderRadius: 10,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  background: isToday ? 'var(--tnf-fg-1)' : 'transparent',
                  color: isToday ? '#fff' : 'var(--tnf-fg-2)',
                  fontSize: 13, fontWeight: 600,
                  fontFamily: 'var(--tnf-font-mono)',
                  position: 'relative',
                }}>
                  {d}
                  {s && <div style={{
                    width: 4, height: 4, borderRadius: '50%',
                    background: isToday ? '#fff' : colors[s],
                    marginTop: 2,
                  }}/>}
                </div>
              );
            })}
          </div>
        </TnfCard>

        <div style={{ marginTop: 18 }}>
          <TnfEyebrow style={{ marginBottom: 12 }}>THIS WEEK · 4 SESSIONS</TnfEyebrow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { day: 'Mon', date: 11, title: 'Push', meta: '47 min · 4 312 kg', tag: 'P' },
              { day: 'Wed', date: 13, title: 'Pull', meta: '52 min · 5 040 kg', tag: 'L' },
              { day: 'Thu', date: 14, title: 'Legs', meta: '63 min · 6 280 kg · 1 PR', tag: 'L', pr: true },
              { day: 'Fri', date: 15, title: 'Pull', meta: 'In progress · 24 min', tag: 'L', live: true },
            ].map((s) => (
              <div key={s.date} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px', background: '#fff', borderRadius: 14,
                boxShadow: '0 2px 8px rgba(10,10,11,0.04)',
              }}>
                <div style={{
                  width: 44, textAlign: 'center',
                }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--tnf-fg-4)', letterSpacing: '0.06em' }}>{s.day.toUpperCase()}</div>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 22, fontWeight: 700, color: 'var(--tnf-fg-1)' }}>{s.date}</div>
                </div>
                <div style={{ width: 3, height: 32, borderRadius: 2, background: colors[s.tag] }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {s.title}
                    {s.pr && <TnfBadge tone="pr" style={{ padding: '2px 6px', fontSize: 9 }}>PR</TnfBadge>}
                    {s.live && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF2D55' }}/>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>{s.meta}</div>
                </div>
                <IconChevron size={16} style={{ color: 'var(--tnf-fg-5)' }}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CalendarScreen });
