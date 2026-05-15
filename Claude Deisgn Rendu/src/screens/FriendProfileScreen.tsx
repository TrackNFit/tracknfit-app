// src/screens/FriendProfileScreen.tsx — A friend's public profile.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Avatar, Button, ButtonTonal } from '../components/ui/tnf';

export const FriendProfileScreen: React.FC<{ params?: Record<string, unknown> }> = ({ params }) => {
  const friends = useStore((s) => s.friends);
  const goBack = useStore((s) => s.goBack);
  const id = params?.id as string | undefined;
  const friend = (id && friends.find(f => f.id === id)) || friends[0];
  if (!friend) return null;

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={friend.name} eyebrow="PROFIL" back={goBack}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card style={{ textAlign: 'center', padding: 24 }}>
          <Avatar initials={friend.avatar_initials} size={72}/>
          <h2 style={{ marginTop: 14 }}>{friend.name}</h2>
          <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4 }}>
            Streak de {friend.streak_days} jours · {friend.weekly_sessions} séances cette semaine
          </div>
        </Card>

        <Card>
          <Eyebrow style={{ marginBottom: 10 }}>RECORDS PARTAGÉS</Eyebrow>
          {[
            { exo: 'Développé couché', val: '110 kg × 5', date: '4 mai' },
            { exo: 'Squat', val: '160 kg × 3', date: '1 mai' },
            { exo: 'Soulevé de terre', val: '200 kg × 1', date: '28 avr' },
          ].map((p, i) => (
            <div key={p.exo} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 0', borderTop: i === 0 ? 'none' : '0.5px solid var(--tnf-border-1)',
            }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{p.exo}</div>
              <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 13, color: 'var(--tnf-fg-2)' }}>{p.val}</div>
            </div>
          ))}
        </Card>

        <div style={{ display: 'flex', gap: 10 }}>
          <ButtonTonal full>Encourager</ButtonTonal>
          <Button full>Provoquer</Button>
        </div>
      </div>
    </div>
  );
};
