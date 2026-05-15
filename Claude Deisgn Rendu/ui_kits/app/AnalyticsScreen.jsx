// AnalyticsScreen.jsx — strength / cardio / weight / photos / leaderboard tabs.

function Line({ values, color = 'var(--tnf-brand-red)', fill = 'rgba(255,45,85,0.10)' }) {
  const W = 320, H = 120, P = 4;
  const max = Math.max(...values), min = Math.min(...values);
  const range = max - min || 1;
  const pts = values.map((v, i) => {
    const x = P + (i / (values.length - 1)) * (W - 2*P);
    const y = P + (1 - (v - min) / range) * (H - 2*P);
    return [x, y];
  });
  const path = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = path + ` L${pts.at(-1)[0]},${H} L${pts[0][0]},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="120" preserveAspectRatio="none">
      <path d={area} fill={fill}/>
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="4" fill={color}/>
      <circle cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="8" fill={color} fillOpacity="0.2"/>
    </svg>
  );
}

function AnalyticsScreen() {
  const [tab, setTab] = React.useState('strength');
  const tabs = [
    { id: 'strength', label: 'Strength' },
    { id: 'cardio', label: 'Cardio' },
    { id: 'weight', label: 'Weight' },
    { id: 'photos', label: 'Photos' },
    { id: 'board', label: 'Friends' },
  ];

  return (
    <div style={{ paddingBottom: 120 }}>
      <TnfScreenHeader eyebrow="LAST 90 DAYS" title="Analytics" />

      {/* Tab scroll */}
      <div style={{
        display: 'flex', gap: 8, padding: '0 20px 16px',
        overflowX: 'auto', WebkitOverflowScrolling: 'touch',
      }}>
        {tabs.map(t => (
          <TnfChip key={t.id} on={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</TnfChip>
        ))}
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Hero chart */}
        <TnfCard>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <TnfEyebrow>BENCH PRESS · 1RM EST</TnfEyebrow>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                <div style={{
                  fontFamily: 'var(--tnf-font-mono)', fontWeight: 600,
                  fontSize: 36, letterSpacing: '-0.025em', lineHeight: 1,
                }}>118.5</div>
                <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)' }}>kg</div>
              </div>
              <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-success)', marginTop: 4 }}>↑ 8.5 kg · 90d</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['1M', '3M', '1Y', 'All'].map((p, i) => (
                <button key={p} style={{
                  padding: '4px 10px', borderRadius: 8, border: 0, fontSize: 11, fontWeight: 600,
                  background: i === 1 ? 'var(--tnf-fg-1)' : 'transparent',
                  color: i === 1 ? '#fff' : 'var(--tnf-fg-3)',
                }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <Line values={[108, 110, 109, 112, 111, 113, 115, 114, 117, 116, 118, 118.5]} />
          </div>
        </TnfCard>

        {/* Volume by muscle */}
        <TnfCard>
          <TnfEyebrow style={{ marginBottom: 14 }}>VOLUME BY MUSCLE · 30D</TnfEyebrow>
          {[
            { name: 'Chest',     pct: 92, value: '12 420 kg' },
            { name: 'Back',      pct: 88, value: '11 800 kg' },
            { name: 'Quads',     pct: 75, value:  '9 980 kg' },
            { name: 'Shoulders', pct: 60, value:  '8 040 kg' },
            { name: 'Triceps',   pct: 55, value:  '7 320 kg' },
            { name: 'Biceps',    pct: 40, value:  '5 280 kg' },
          ].map((m) => (
            <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
              <div style={{ width: 72, fontSize: 13, fontWeight: 500 }}>{m.name}</div>
              <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--tnf-surface-2)', overflow: 'hidden' }}>
                <div style={{
                  width: `${m.pct}%`, height: '100%',
                  background: 'var(--tnf-gradient-perf)', borderRadius: 4,
                }}/>
              </div>
              <div style={{
                width: 74, textAlign: 'right',
                fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-3)',
              }}>{m.value}</div>
            </div>
          ))}
        </TnfCard>

        {/* PR streak */}
        <TnfCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <TnfEyebrow>PRs · 90D</TnfEyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)' }}>12 total</div>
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
        </TnfCard>
      </div>
    </div>
  );
}

Object.assign(window, { AnalyticsScreen });
