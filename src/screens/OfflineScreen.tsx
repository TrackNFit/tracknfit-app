// src/screens/OfflineScreen.tsx
import React from 'react';
import { useStore } from '../stores/useStore';
import { Button, EmptyState } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const OfflineScreen: React.FC = () => {
  const setOnline = useStore((s) => s.setOnline);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24 }}>
      <EmptyState
        icon={<span style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 800 }}>×</span>}
        title={t('states.offline_title')}
        message={t('states.offline_sub')}
        cta={<Button onClick={() => setOnline(true)}>Réessayer</Button>}
      />
    </div>
  );
};
