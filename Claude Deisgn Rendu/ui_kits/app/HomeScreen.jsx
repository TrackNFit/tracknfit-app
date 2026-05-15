// HomeScreen.jsx — Dashboard. Hero last session, 7-day stats, today's routine,
// recent PRs, body metrics preview, AI coach CTA.

function HomeScreen({ onSession, onAi }) {
  return (
    <div style={{ paddingBottom: 120 }}>
      <TnfScreenHeader
        eyebrow="FRI · MAY 15"
        title="Morning, Alex."
        trailing={
          <button style={{
            width: 40, height: 40, borderRadius: '50%', border: 0,
            background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center',
            position: 'relative',
          }}>
            <IconBell size={20}/>
            <span style={{
              position: 'absolute', top: 8, right: 9, width: 8, height: 8,
              borderRadius: '50%', background: '#FF2D55',
              boxShadow: '0 0 0 2px var(--tnf-surface-2)',
            }}/>
          </button>
        }
      />

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Hero last session */}
        <TnfCard dark style={{ padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <TnfEyebrow dark>LAST SESSION · YESTERDAY</TnfEyebrow>
            <TnfBadge tone="pr">+1 PR</TnfBadge>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, marginTop: 10, letterSpacing: '-0.022em' }}>
            Push · 47 min
          </div>
          <div style={{
            display: 'flex', gap: 18, marginTop: 14,
            fontFamily: 'var(--tnf-font-mono)', fontSize: 13,
            color: 'rgba(255,255,255,0.7)',
          }}>
            <div><span style={{ color: '#fff', fontWeight: 600 }}>4 312</span> kg</div>
            <div><span style={{ color: '#fff', fontWeight: 600 }}>24</span> sets</div>
            <div><span style={{ color: '#fff', fontWeight: 600 }}>8</span> exercises</div>
          </div>
        </TnfCard>

        {/* Today's routine CTA */}
        <TnfCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <TnfEyebrow>TODAY · PULL</TnfEyebrow>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>5 exercises · 45 min</div>
              <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)', marginTop: 4 }}>
                Deadlift · Pull-ups · Row · Curls · Face pulls
              </div>
            </div>
            <TnfPrimaryButton
              onClick={onSession}
              trailing={<IconChevron size={16} stroke={2.5}/>}
              style={{ padding: '12px 18px', fontSize: 14 }}
            >Start</TnfPrimaryButton>
          </div>
        </TnfCard>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <TnfCard style={{ padding: 18 }}>
            <TnfStat eyebrow="VOLUME · 7D" value="28 412" unit="kg" delta="↑ 14%" />
            <div style={{ marginTop: 10 }}><TnfSparkbars /></div>
          </TnfCard>
          <TnfCard style={{ padding: 18 }}>
            <TnfStat eyebrow="SESSIONS" value="4" unit="/ 5 plan" delta="on track" deltaTone="info" />
            <div style={{ marginTop: 10, display: 'flex', gap: 4 }}>
              {[1,1,1,1,0].map((on,i) => (
                <div key={i} style={{
                  flex: 1, height: 6, borderRadius: 3,
                  background: on ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-3)',
                }} />
              ))}
            </div>
          </TnfCard>
          <TnfCard style={{ padding: 18 }}>
            <TnfStat eyebrow="WEIGHT" value="82.4" unit="kg" delta="↓ 0.6 kg" deltaTone="success" />
            <div style={{ marginTop: 10 }}>
              <TnfSparkbars values={[85,84,82,83,82,81,82]} highlight={6} color="var(--tnf-success)"/>
            </div>
          </TnfCard>
          <TnfCard style={{ padding: 18 }}>
            <TnfStat eyebrow="CARDIO · 7D" value="142" unit="min" delta="↓ 8 min" deltaTone="danger" />
            <div style={{ marginTop: 10 }}>
              <TnfSparkbars values={[30,0,40,25,0,30,17]} highlight={-1} color="var(--tnf-info)"/>
            </div>
          </TnfCard>
        </div>

        {/* AI coach CTA */}
        <TnfCard onClick={onAi} style={{
          padding: 18, cursor: 'pointer',
          background: 'linear-gradient(135deg, rgba(255,45,85,0.08) 0%, rgba(255,138,26,0.08) 100%)',
          boxShadow: 'inset 0 0 0 1px rgba(255,45,85,0.10)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--tnf-gradient-perf)', color: '#fff',
              display: 'grid', placeItems: 'center',
              boxShadow: '0 8px 20px rgba(255,45,85,0.30)',
            }}><IconSparkles size={20}/></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Your right knee has 3 flags</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>
                Consider swapping back squat for split squat this week.
              </div>
            </div>
            <IconChevron size={18} style={{ color: 'var(--tnf-fg-4)' }}/>
          </div>
        </TnfCard>

        {/* Recent PR */}
        <TnfCard>
          <TnfEyebrow style={{ marginBottom: 10 }}>RECENT PR</TnfEyebrow>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'rgba(255,45,85,0.10)', color: '#FF2D55',
              display: 'grid', placeItems: 'center',
            }}><IconFlame size={22}/></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Bench press · 100 kg × 5</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>+7.5 kg from last attempt</div>
            </div>
            <div style={{
              fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)',
            }}>2d ago</div>
          </div>
        </TnfCard>
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen });
