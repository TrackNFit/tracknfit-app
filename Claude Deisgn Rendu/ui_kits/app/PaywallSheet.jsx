// PaywallSheet.jsx — full-screen paywall with 3 plans.

function PaywallSheet({ open, onClose }) {
  const [plan, setPlan] = React.useState('annual');
  const plans = [
    { id: 'monthly',  label: 'Monthly',  price: '€9.99',   per: '/ month',  note: '' },
    { id: 'annual',   label: 'Annual',   price: '€59.99',  per: '/ year',   note: 'Save 50%' },
    { id: 'lifetime', label: 'Lifetime', price: '€199',    per: 'one-time', note: 'Best value' },
  ];

  const features = [
    'AI coach with full programming',
    'Unlimited templates & routines',
    'Body metrics tracking — full set',
    'Nutrition + macro targets',
    'Friends leaderboard & sharing',
    'Apple Health · Garmin · Strava sync',
  ];

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 60,
      pointerEvents: open ? 'auto' : 'none',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(10,10,11,0.45)',
        opacity: open ? 1 : 0,
        transition: 'opacity 240ms var(--tnf-ease-ios)',
      }}/>
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, top: 0,
        background: '#0A0A0B', color: '#fff',
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 420ms var(--tnf-ease-ios)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '54px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div/>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: '50%', border: 0,
            background: 'rgba(255,255,255,0.10)', color: '#fff',
            display: 'grid', placeItems: 'center',
          }}><IconClose size={16}/></button>
        </div>

        <div style={{ padding: '20px 20px 0', flex: 1, overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <IconSparkles size={20} style={{ color: '#FF8A1A' }}/>
            <TnfEyebrow dark>TRACKNFIT PRO</TnfEyebrow>
          </div>
          <div style={{
            fontSize: 36, fontWeight: 800, marginTop: 12,
            letterSpacing: '-0.030em', lineHeight: 1.04,
          }}>
            Unlock the<br/>
            <span style={{
              background: 'var(--tnf-gradient-perf)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>full coach.</span>
          </div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', marginTop: 10, lineHeight: 1.45 }}>
            Programming, nutrition, and analytics that actually pay attention.
          </div>

          {/* Features */}
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.10)',
                  display: 'grid', placeItems: 'center', color: '#FF8A1A',
                }}><IconCheck size={14} stroke={2.5}/></div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.92)' }}>{f}</div>
              </div>
            ))}
          </div>

          {/* Plans */}
          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {plans.map(p => {
              const on = plan === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 16px', borderRadius: 14,
                    background: on ? 'rgba(255,255,255,0.08)' : 'transparent',
                    border: on ? '1.5px solid #FF2D55' : '1.5px solid rgba(255,255,255,0.10)',
                    color: '#fff', cursor: 'pointer',
                    fontFamily: 'var(--tnf-font-sans)', textAlign: 'left',
                  }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: on ? '0' : '1.5px solid rgba(255,255,255,0.30)',
                    background: on ? 'var(--tnf-brand-red)' : 'transparent',
                    display: 'grid', placeItems: 'center',
                  }}>{on && <IconCheck size={14} stroke={3}/>}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{p.label}</div>
                    {p.note && <div style={{ fontSize: 11, color: '#FF8A1A', fontWeight: 600, marginTop: 2 }}>{p.note}</div>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 17, fontWeight: 600 }}>{p.price}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{p.per}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky CTA */}
        <div style={{
          padding: '14px 20px calc(env(safe-area-inset-bottom, 0px) + 18px)',
          background: 'linear-gradient(180deg, rgba(10,10,11,0) 0%, #0A0A0B 30%)',
        }}>
          <TnfPrimaryButton full style={{ padding: '16px 22px', fontSize: 16 }}>
            Continue · {plans.find(p => p.id === plan).price}
          </TnfPrimaryButton>
          <div style={{
            textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.5)',
            marginTop: 10,
          }}>
            Cancel anytime · auto-renews · App Store
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PaywallSheet });
