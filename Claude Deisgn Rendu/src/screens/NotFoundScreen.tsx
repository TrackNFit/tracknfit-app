// src/screens/NotFoundScreen.tsx
import React from 'react';
import { useStore } from '../stores/useStore';
import { Button, EmptyState } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const NotFoundScreen: React.FC = () => {
  const resetTo = useStore((s) => s.resetTo);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24 }}>
      <EmptyState
        icon={<span style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 800, fontSize: 22 }}>404</span>}
        title={t('states.not_found_title')}
        message={t('states.not_found_sub')}
        cta={<Button onClick={() => resetTo('home')}>Retour à l'accueil</Button>}
      />
    </div>
  );
};
