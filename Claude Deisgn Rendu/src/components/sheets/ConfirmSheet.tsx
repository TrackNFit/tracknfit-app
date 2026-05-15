// src/components/sheets/ConfirmSheet.tsx — global confirm dialog driven by store.
// Use store.askConfirm({title, message, ...}) to open.

import React from 'react';
import { useStore } from '../../stores/useStore';
import { BottomSheet, Button, ButtonDanger, ButtonGhost } from '../ui/tnf';

export const ConfirmSheet: React.FC = () => {
  const intent = useStore((s) => s.confirm);
  const resolve = useStore((s) => s.resolveConfirm);
  const open = !!intent;

  return (
    <BottomSheet open={open} onClose={() => resolve(false)} height="auto" hideHandle>
      <div style={{ padding: '12px 24px calc(var(--tnf-safe-bottom) + 18px)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0 12px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--tnf-surface-3)' }}/>
        </div>
        <h3 style={{ textAlign: 'center' }}>{intent?.title}</h3>
        {intent?.message && (
          <p className="tnf-body-sm" style={{ textAlign: 'center', marginTop: 8, color: 'var(--tnf-fg-3)' }}>
            {intent.message}
          </p>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
          {intent?.destructive
            ? <ButtonDanger full onClick={() => resolve(true)}>{intent?.confirm_label || 'Supprimer'}</ButtonDanger>
            : <Button full onClick={() => resolve(true)}>{intent?.confirm_label || 'Confirmer'}</Button>}
          <ButtonGhost full onClick={() => resolve(false)}>{intent?.cancel_label || 'Annuler'}</ButtonGhost>
        </div>
      </div>
    </BottomSheet>
  );
};
