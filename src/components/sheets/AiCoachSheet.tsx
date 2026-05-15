// src/components/sheets/AiCoachSheet.tsx — quick AI chat overlay (88% sheet).
// For full-screen AI conversation, use the AiCoachScreen route.

import React from 'react';
import { useStore } from '../../stores/useStore';
import { BottomSheet, Eyebrow, IconButton } from '../ui/tnf';
import { IconClose, IconSparkles, IconSend } from '../ui/icons';
import { t } from '../../core/i18n';

export const AiCoachSheet: React.FC = () => {
  const sheet = useStore((s) => s.sheet);
  const close = useStore((s) => s.closeSheet);
  const chat = useStore((s) => s.chat);
  const sendMsg = useStore((s) => s.sendChatMessage);
  const applyTool = useStore((s) => s.applyAiTool);
  const [draft, setDraft] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const open = sheet === 'ai_coach';

  const send = () => {
    if (!draft.trim()) return;
    sendMsg(draft);
    setDraft('');
  };

  React.useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat.length, open]);

  return (
    <BottomSheet open={open} onClose={close} height="88%">
      <div style={{ padding: '8px 20px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
          display: 'grid', placeItems: 'center',
          boxShadow: 'var(--tnf-shadow-accent)',
        }}><IconSparkles size={18}/></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>{t('ai.title')}</div>
          <div style={{ fontSize: 11, color: 'var(--tnf-fg-3)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--tnf-success)' }}/>
            {t('ai.online')}
          </div>
        </div>
        <IconButton aria="Fermer" onClick={close} size={32}><IconClose size={16}/></IconButton>
      </div>

      <div ref={scrollRef} style={{
        flex: 1, overflowY: 'auto', padding: '8px 20px 16px',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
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
                background: 'var(--tnf-bg)',
              }}>
                <Eyebrow style={{ marginBottom: 6 }}>{t(`ai.tools.${tc.name}`)}</Eyebrow>
                <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)', fontFamily: 'var(--tnf-font-mono)' }}>
                  {Object.entries(tc.args).map(([k, v]) => `${k}=${String(v)}`).join(' · ')}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button onClick={() => applyTool(m.id, idx)} className="tnf-press" style={{
                    flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                    background: tc.status === 'applied' ? 'var(--tnf-success)' : 'var(--tnf-fg-1)',
                    color: 'var(--tnf-bg)', fontSize: 12, fontWeight: 600,
                  }}>{tc.status === 'applied' ? 'Appliqué' : t('ai.apply')}</button>
                  <button className="tnf-press" style={{
                    flex: 1, padding: '8px 12px', borderRadius: 10, border: 0,
                    background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)',
                    fontSize: 12, fontWeight: 600,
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
              flex: 1, border: 0, background: 'transparent', outline: 'none',
              padding: '8px 14px', fontFamily: 'var(--tnf-font-sans)', fontSize: 14,
              color: 'var(--tnf-fg-1)', minWidth: 0,
            }}
          />
          <button onClick={send} className="tnf-press" style={{
            width: 36, height: 36, borderRadius: '50%', border: 0,
            background: draft.trim() ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-3)',
            color: 'var(--tnf-fg-on-accent)', display: 'grid', placeItems: 'center',
            flexShrink: 0,
          }}><IconSend size={16}/></button>
        </div>
      </div>
    </BottomSheet>
  );
};
