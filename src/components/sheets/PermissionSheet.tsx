// src/components/sheets/PermissionSheet.tsx — pre-prompt for OS permissions.

import React from 'react';
import { useStore } from '../../stores/useStore';
import { BottomSheet, Button, ButtonGhost, Eyebrow } from '../ui/tnf';
import { IconCamera, IconBell } from '../ui/icons';

interface PermPayload { kind: 'camera' | 'notif'; onAllow?: () => void; }

export const PermissionSheet: React.FC = () => {
  const sheet = useStore((s) => s.sheet);
  const payload = useStore((s) => s.sheet_payload) as PermPayload | undefined;
  const close = useStore((s) => s.closeSheet);
  const open = sheet === 'permission';
  const isCamera = payload?.kind === 'camera';

  return (
    <BottomSheet open={open} onClose={close} height="auto" hideHandle>
      <div style={{ padding: '16px 24px calc(var(--tnf-safe-bottom) + 18px)' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--tnf-surface-3)' }}/>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: 'var(--tnf-gradient-soft)', color: 'var(--tnf-brand-red)',
            display: 'grid', placeItems: 'center',
          }}>
            {isCamera ? <IconCamera size={28}/> : <IconBell size={28}/>}
          </div>
        </div>
        <Eyebrow style={{ textAlign: 'center' }}>{isCamera ? 'CAMÉRA' : 'NOTIFICATIONS'}</Eyebrow>
        <h3 style={{ textAlign: 'center', marginTop: 6 }}>
          {isCamera ? 'Accès à la caméra' : 'Activer les notifications'}
        </h3>
        <p className="tnf-body-sm" style={{ textAlign: 'center', marginTop: 6, color: 'var(--tnf-fg-3)', maxWidth: 320, marginInline: 'auto' }}>
          {isCamera
            ? 'Pour prendre tes photos de posing en fin de séance. Aucune photo n\'est jamais partagée sans ton accord.'
            : 'Rappels de séance, streaks, alerte récup. Tout est désactivable depuis les Paramètres.'}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
          <Button full onClick={() => { payload?.onAllow?.(); close(); }}>Autoriser</Button>
          <ButtonGhost full onClick={close}>Plus tard</ButtonGhost>
        </div>
      </div>
    </BottomSheet>
  );
};
