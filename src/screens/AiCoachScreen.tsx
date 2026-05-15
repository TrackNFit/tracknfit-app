// src/screens/AiCoachScreen.tsx — full-screen version of the AI chat.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Eyebrow } from '../components/ui/tnf';
import { IconSparkles, IconSend } from '../components/ui/icons';
import { t } from '../core/i18n';

export const AiCoachScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const chat = useStore((s) => s.chat);
  const sendMsg = useStore((s) => s.sendChatMessage);
  const applyTool = useStore((s) => s.applyAiTool);
  const [draft, setDraft] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chat.length]);

  const send = () => {
    if (!draft.trim()) return;
    sendMsg(draft); setDraft('');
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <ScreenHeader
        title={t('ai.title')}
        eyebrow="COACH"
        back={goBack}
        trailing={
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 10px', borderRadius: 999,
            background: 'var(--tnf-success-soft)', color: 'var(--tnf-success-fg)',
            fontSize: 11, fontWeight: 700, letterSpacing: '0.02em',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--tnf-success)' }}/>
            EN LIGNE
          </div>
        }
      />

      <div ref={scrollRef} style={{
        flex: 1, overflowY: 'auto', padding: '8px 20px 16px',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        {/* Tool capabilities (visible once at top) */}
        <div style={{
          padding: 14, background: 'var(--tnf-gradient-soft)', borderRadius: 14,
          marginBottom: 6,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <IconSparkles size={16} style={{ color: 'var(--tnf-brand-red)' }}/>
            <Eyebrow>CAPACITÉS DU COACH</Eyebrow>
          </div>
          <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Créer séance','Modèle','Replanifier','Log poids','Cardio','Calories','Notes','Blessure','Périodisation','Supprimer','Résoudre'].map(c => (
              <span key={c} style={{
                padding: '5px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                background: 'var(--tnf-bg)', color: 'var(--tnf-fg-2)',
                boxShadow: 'var(--tnf-shadow-xs)',
              }}>{c}</span>
            ))}
          </div>
        </div>

        {chat.map((m) => (
          <React.Fragment key={m.id}>
            <div style={{
              alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '82%', padding: '10px 14px', borderRadius: 16,
              fontSize: 14, lineHeight: 1.45,
              background: m.from === 'user' ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
              color: m.from === 'user' ? 'var(--tnf-bg)' : 'var(--tnf-fg-1)',
              borderBottomRightRadius: m.from === 'user' ? 4 : 16,
              borderBottomLeftRadius: m.from === 'user' ? 16 : 4,
            }}>{m.text}</div>
            {m.tool_calls?.map((tc, idx) => (
              <div key={idx} style={{
                alignSelf: 'flex-start', maxWidth: '82%',
                border: '1px solid var(--tnf-border-2)', borderRadius: 14, padding: 12,
              }}>
                <Eyebrow style={{ marginBottom: 6 }}>{t(`ai.tools.${tc.name}`)}</Eyebrow>
                <div style={{ fontSize: 13, fontFamily: 'var(--tnf-font-mono)', color: 'var(--tnf-fg-3)' }}>
                  {Object.entries(tc.args).map(([k, v]) => `${k}=${String(v)}`).join(' · ') || '—'}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button onClick={() => applyTool(m.id, idx)} className="tnf-press" style={{
                    flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                    background: tc.status === 'applied' ? 'var(--tnf-success)' : 'var(--tnf-fg-1)',
                    color: 'var(--tnf-bg)', fontSize: 12, fontWeight: 600,
                  }}>{tc.status === 'applied' ? 'Appliqué' : t('ai.apply')}</button>
                  <button className="tnf-press" style={{
                    flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                    background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)', fontSize: 12, fontWeight: 600,
                  }}>{t('ai.tweak')}</button>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>

      <div style={{
        padding: '8px 14px calc(var(--tnf-safe-bottom) + 14px)',
        borderTop: '0.5px solid var(--tnf-border-1)',
        background: 'var(--tnf-bg-elevated)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: 6, background: 'var(--tnf-surface-2)', borderRadius: 999,
        }}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={t('ai.placeholder')}
            style={{
              flex: 1, minWidth: 0, border: 0, background: 'transparent', outline: 'none',
              padding: '8px 14px', fontFamily: 'var(--tnf-font-sans)', fontSize: 14, color: 'var(--tnf-fg-1)',
            }}
          />
          <button onClick={send} className="tnf-press" style={{
            width: 36, height: 36, borderRadius: '50%', border: 0, flexShrink: 0,
            background: draft.trim() ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-3)',
            color: 'var(--tnf-fg-on-accent)', display: 'grid', placeItems: 'center',
          }}><IconSend size={16}/></button>
        </div>
      </div>
    </div>
  );
};
