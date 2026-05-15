// ProfileScreen.jsx — user header, body metrics, settings list.

function ProfileScreen({ onPaywall }) {
  return (
    <div style={{ paddingBottom: 120 }}>
      <TnfScreenHeader eyebrow="ACCOUNT" title="Profile" />

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* User card */}
        <TnfCard>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF2D55 0%, #FF8A1A 100%)',
              display: 'grid', placeItems: 'center', color: '#fff',
              fontWeight: 800, fontSize: 22, fontFamily: 'var(--tnf-font-sans)',
            }}>AK</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Alex Karpov</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>Joined Jan 2026 · 142 sessions</div>
            </div>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
            marginTop: 16, paddingTop: 16,
            borderTop: '0.5px solid rgba(10,10,11,0.06)',
          }}>
            {[
              ['Weight', '82.4', 'kg'],
              ['Height', '184', 'cm'],
              ['Age', '29', ''],
              ['Level', 'Adv', ''],
            ].map(([k,v,u]) => (
              <div key={k}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--tnf-fg-4)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{k}</div>
                <div style={{ marginTop: 2, fontFamily: 'var(--tnf-font-mono)', fontSize: 17, fontWeight: 600 }}>
                  {v}{u && <span style={{ fontSize: 10, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>{u}</span>}
                </div>
              </div>
            ))}
          </div>
        </TnfCard>

        {/* Premium upsell */}
        <TnfCard
          onClick={onPaywall}
          style={{
            padding: 0, cursor: 'pointer',
            background: '#0A0A0B', color: '#fff', overflow: 'hidden', position: 'relative',
          }}
        >
          <div style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <IconSparkles size={18} style={{ color: '#FF8A1A' }}/>
              <TnfEyebrow dark>TRACKNFIT PRO</TnfEyebrow>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 8, letterSpacing: '-0.018em' }}>
              Unlock the full coach.
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>
              AI programming · unlimited templates · nutrition · friends leaderboard.
            </div>
            <div style={{
              marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 999,
              background: 'var(--tnf-gradient-perf)', color: '#fff',
              fontSize: 13, fontWeight: 600,
            }}>From €4.99/mo<IconChevron size={14} stroke={2.5}/></div>
          </div>
          <div style={{
            position: 'absolute', right: -40, top: -40, width: 160, height: 160,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,45,85,0.30), transparent 60%)',
            pointerEvents: 'none',
          }}/>
        </TnfCard>

        {/* Body metrics */}
        <TnfCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <TnfEyebrow>BODY METRICS</TnfEyebrow>
            <button style={{
              background: 'transparent', border: 0, fontSize: 12, color: 'var(--tnf-brand-red)', fontWeight: 600,
            }}>Log update</button>
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column' }}>
            {[
              { name: 'Weight', value: '82.4 kg', delta: '↓ 0.6', tone: 'success' },
              { name: 'Body fat', value: '14.2 %', delta: '↓ 0.4', tone: 'success' },
              { name: 'Chest', value: '108 cm', delta: '↑ 0.5', tone: 'success' },
              { name: 'Waist',  value: '82 cm',  delta: '↓ 0.5', tone: 'success' },
              { name: 'Biceps · L', value: '38 cm', delta: '—', tone: 'neutral' },
            ].map((m, i) => (
              <div key={m.name} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 0',
                borderTop: i === 0 ? 'none' : '0.5px solid rgba(10,10,11,0.06)',
              }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{m.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 14, fontWeight: 600 }}>{m.value}</div>
                  <div style={{
                    fontFamily: 'var(--tnf-font-mono)', fontSize: 11,
                    color: m.tone === 'success' ? 'var(--tnf-success)' : m.tone === 'danger' ? 'var(--tnf-danger)' : 'var(--tnf-fg-4)',
                    width: 36, textAlign: 'right',
                  }}>{m.delta}</div>
                </div>
              </div>
            ))}
          </div>
        </TnfCard>

        {/* Settings list */}
        <TnfCard style={{ padding: 0 }}>
          {[
            { name: 'Notifications', meta: 'On' },
            { name: 'Units', meta: 'Metric · kg / cm' },
            { name: 'Appearance', meta: 'Auto' },
            { name: 'Privacy', meta: '' },
            { name: 'Help & support', meta: '' },
          ].map((r, i) => (
            <div key={r.name} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 20px',
              borderTop: i === 0 ? 'none' : '0.5px solid rgba(10,10,11,0.06)',
            }}>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 500 }}>{r.name}</div>
              {r.meta && <div style={{ fontSize: 12, color: 'var(--tnf-fg-4)' }}>{r.meta}</div>}
              <IconChevron size={16} style={{ color: 'var(--tnf-fg-5)' }}/>
            </div>
          ))}
        </TnfCard>

        <button style={{
          background: 'transparent', border: 0, color: 'var(--tnf-danger)',
          fontSize: 14, fontWeight: 600, padding: '8px 0',
        }}>Log out</button>
      </div>
    </div>
  );
}

Object.assign(window, { ProfileScreen });
