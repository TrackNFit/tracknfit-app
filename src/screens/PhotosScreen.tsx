// src/screens/PhotosScreen.tsx — Gallery view per day.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, EmptyState, Button } from '../components/ui/tnf';
import { IconCamera } from '../components/ui/icons';

export const PhotosScreen: React.FC<{ params?: Record<string, unknown> }> = ({ params }) => {
  const photos = useStore((s) => s.photos);
  const goBack = useStore((s) => s.goBack);
  const openSheet = useStore((s) => s.openSheet);

  const dateNum = (params?.date as number | undefined);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader
        eyebrow={dateNum ? `JOUR ${dateNum}` : 'PROGRESSION'}
        title="Photos"
        back={goBack}
      />
      <div style={{ padding: '0 20px' }}>
        {photos.length === 0 ? (
          <EmptyState
            icon={<IconCamera size={26}/>}
            title="Aucune photo"
            message="Ajoute une photo de posing depuis ta séance terminée pour suivre ta progression visuelle."
            cta={
              <Button onClick={() => openSheet('permission', { kind: 'camera' })}>
                Prendre une photo
              </Button>
            }
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {photos.map((p) => (
              <div key={p.id} style={{
                aspectRatio: '3/4', borderRadius: 14,
                background: 'var(--tnf-surface-2)',
                backgroundImage: p.uri ? `url(${p.uri})` : undefined,
                backgroundSize: 'cover', backgroundPosition: 'center',
              }}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
