// src/screens/IntegrationsScreen.tsx — Apple Health / Garmin / Strava.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, ListRow, Switch } from '../components/ui/tnf';
import { IconHeart, IconApple, IconShield } from '../components/ui/icons';

export const IntegrationsScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const [apple, setApple] = React.useState(true);
  const [garmin, setGarmin] = React.useState(false);
  const [strava, setStrava] = React.useState(false);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title="Intégrations" eyebrow="SOURCES DE DONNÉES" back={goBack}/>
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card style={{ padding: 0 }}>
          <ListRow
            leading={<IconApple size={20} style={{ color: 'var(--tnf-fg-3)' }}/>}
            title="Apple Health"
            subtitle={apple ? 'Connecté · sync auto' : 'Importer activité, FC, sommeil'}
            trailing={<Switch checked={apple} onChange={setApple}/>}
          />
          <ListRow
            leading={<IconHeart size={20} style={{ color: 'var(--tnf-fg-3)' }}/>}
            title="Garmin Connect"
            subtitle={garmin ? 'Connecté' : 'Importer courses, vélo, FC'}
            trailing={<Switch checked={garmin} onChange={setGarmin}/>}
          />
          <ListRow
            leading={<IconShield size={20} style={{ color: 'var(--tnf-fg-3)' }}/>}
            title="Strava"
            subtitle={strava ? 'Connecté' : 'Importer kudos, segments'}
            trailing={<Switch checked={strava} onChange={setStrava}/>}
          />
        </Card>
        <div style={{ fontSize: 12, color: 'var(--tnf-fg-4)', padding: '8px 4px' }}>
          Les données sont importées en lecture seule. Tu peux révoquer l'accès à tout moment.
        </div>
      </div>
    </div>
  );
};
