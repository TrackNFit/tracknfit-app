// src/screens/DeleteAccountScreen.tsx — Type SUPPRIMER to confirm permanent delete.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, ButtonDanger, ButtonGhost } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const DeleteAccountScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const deleteAccount = useStore((s) => s.deleteAccount);
  const [confirm, setConfirm] = React.useState('');
  const isValid = confirm.trim() === 'SUPPRIMER';

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('settings.delete_title')} eyebrow="ZONE DANGER" back={goBack}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Card style={{ background: 'var(--tnf-danger-soft)', boxShadow: 'inset 0 0 0 1px var(--tnf-danger-soft)' }}>
          <h3 style={{ color: 'var(--tnf-danger)' }}>Cette action est définitive.</h3>
          <p style={{ marginTop: 10, fontSize: 14, color: 'var(--tnf-fg-2)', lineHeight: 1.5 }}>
            {t('settings.delete_warn')}
          </p>
          <ul style={{ marginTop: 12, paddingLeft: 20, fontSize: 13, color: 'var(--tnf-fg-3)', lineHeight: 1.6 }}>
            <li>Toutes tes séances et records seront effacés.</li>
            <li>Toutes tes photos et mensurations seront supprimées.</li>
            <li>Tes amis perdront l'accès à ton classement.</li>
            <li>Cette action ne peut pas être annulée.</li>
          </ul>
        </Card>

        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--tnf-fg-3)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>
            {t('settings.delete_type')}
          </div>
          <input
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="SUPPRIMER"
            style={{
              width: '100%', padding: '14px 16px', borderRadius: 12,
              background: 'var(--tnf-surface-2)',
              border: '1.5px solid ' + (isValid ? 'var(--tnf-danger)' : 'transparent'),
              outline: 'none', fontFamily: 'var(--tnf-font-mono)', fontSize: 16, fontWeight: 600,
              color: 'var(--tnf-fg-1)', letterSpacing: '0.06em',
            }}/>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <ButtonDanger full size="lg" disabled={!isValid} onClick={() => {
            deleteAccount();
          }}>{t('settings.delete_confirm')}</ButtonDanger>
          <ButtonGhost full onClick={goBack}>{t('common.cancel')}</ButtonGhost>
        </div>
      </div>
    </div>
  );
};
