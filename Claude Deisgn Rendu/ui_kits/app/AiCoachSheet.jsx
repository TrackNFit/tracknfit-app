// AiCoachSheet.jsx — bottom-up modal sheet with AI chat.

function AiCoachSheet({ open, onClose }) {
  const [messages, setMessages] = React.useState([
    { from: 'coach', text: "Your right knee has three flags this month — all on bilateral compound lifts. Would you like to swap back squat for a split-squat block this week?" },
    { from: 'user', text: "Yeah, let's try it. Same volume?" },
    { from: 'coach', text: "Matched per-leg volume — 4 × 8 each side at ~70 % 1RM equivalent. I'll add it to Wednesday and Saturday." },
  ]);
  const [draft, setDraft] = React.useState('');

  const send = () => {
    if (!draft.trim()) return;
    setMessages(m => [...m, { from: 'user', text: draft }]);
    setDraft('');
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      pointerEvents: open ? 'auto' : 'none',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(10,10,11,0.45)',
        opacity: open ? 1 : 0,
        transition: 'opacity 240ms var(--tnf-ease-ios)',
      }}/>
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: '#fff', borderRadius: '24px 24px 0 0',
        height: '88%',
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 420ms var(--tnf-ease-ios)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 -16px 48px rgba(10,10,11,0.18)',
      }}>
        {/* Drag handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--tnf-surface-3)' }}/>
        </div>

        <div style={{ padding: '8px 20px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12,
            background: 'var(--tnf-gradient-perf)', color: '#fff',
            display: 'grid', placeItems: 'center',
            boxShadow: '0 6px 16px rgba(255,45,85,0.30)',
          }}><IconSparkles size={18}/></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>AI Coach</div>
            <div style={{ fontSize: 11, color: 'var(--tnf-fg-3)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--tnf-success)' }}/>
              Online · sees your last 30 days
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: '50%', border: 0,
            background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center',
          }}><IconClose size={16}/></button>
        </div>

        <div style={{
          flex: 1, overflowY: 'auto', padding: '8px 20px 16px',
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '82%',
              padding: '10px 14px', borderRadius: 16,
              fontSize: 14, lineHeight: 1.45,
              background: m.from === 'user' ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
              color: m.from === 'user' ? '#fff' : 'var(--tnf-fg-1)',
              borderBottomRightRadius: m.from === 'user' ? 4 : 16,
              borderBottomLeftRadius: m.from === 'user' ? 16 : 4,
            }}>{m.text}</div>
          ))}

          {/* Suggestion tool card */}
          <div style={{
            alignSelf: 'flex-start', maxWidth: '82%',
            border: '1px solid rgba(10,10,11,0.08)', borderRadius: 14,
            padding: 12, background: '#fff',
          }}>
            <TnfEyebrow style={{ marginBottom: 8 }}>RESCHEDULE · WED</TnfEyebrow>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Legs · split-squat block</div>
            <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>4 × 8 per leg · DB · Bulgarian</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button style={{
                flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                background: 'var(--tnf-fg-1)', color: '#fff',
                fontSize: 12, fontWeight: 600,
              }}>Apply</button>
              <button style={{
                flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)',
                fontSize: 12, fontWeight: 600,
              }}>Tweak</button>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div style={{
          padding: '8px 14px 16px',
          borderTop: '0.5px solid rgba(10,10,11,0.06)',
          background: 'rgba(255,255,255,0.96)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: 6, background: 'var(--tnf-surface-2)', borderRadius: 999,
          }}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask your coach…"
              style={{
                flex: 1, border: 0, background: 'transparent', outline: 'none',
                padding: '8px 14px', fontFamily: 'var(--tnf-font-sans)', fontSize: 14,
                color: 'var(--tnf-fg-1)',
              }}
            />
            <button onClick={send} style={{
              width: 36, height: 36, borderRadius: '50%', border: 0,
              background: draft.trim() ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-3)',
              color: '#fff', display: 'grid', placeItems: 'center',
            }}><IconSend size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AiCoachSheet });
