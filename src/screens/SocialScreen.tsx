// src/screens/SocialScreen.tsx — Friends + leaderboard + badges teaser.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, Eyebrow, Avatar, Badge, Button, EmptyState, IconButton } from '../components/ui/tnf';
import { IconUser, IconChevron, IconShare, IconFlame } from '../components/ui/icons';
import { t } from '../core/i18n';

export const SocialScreen: React.FC = () => {
  const friends = useStore((s) => s.friends);
  const badges = useStore((s) => s.badges);
  const navigate = useStore((s) => s.navigate);
  const goBack = useStore((s) => s.goBack);

  const me = { name: 'Toi', avatar_initials: useStore.getState().user?.avatar_initials || 'TO', weekly_volume_kg: 26800, weekly_sessions: 4, streak_days: 12 };

  const leaderboard = [...friends, me as never].sort((a, b) => b.weekly_volume_kg - a.weekly_volume_kg);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader
        title={t('social.title')}
        eyebrow="COMMUNAUTÉ"
        back={goBack}
        trailing={<IconButton aria={t('social.invite')}><IconShare size={18}/></IconButton>}
      />

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {friends.length === 0 ? (
          <Card style={{ padding: 0 }}>
            <EmptyState
              icon={<IconUser size={24}/>}
              title={t('social.no_friends')}
              message={t('social.no_friends_cta')}
              cta={<Button>{t('social.invite')}</Button>}
            />
          </Card>
        ) : (
          <Card>
            <Eyebrow style={{ marginBottom: 10 }}>{t('social.leaderboard')}</Eyebrow>
            {leaderboard.map((f, idx) => {
              const isMe = (f as { name: string }).name === 'Toi';
              return (
                <button key={(f as { id?: string }).id || 'me'} onClick={() => !isMe && navigate('friend_profile', { id: (f as { id?: string }).id })} className={!isMe ? 'tnf-press' : ''} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  width: '100%', padding: '10px 0',
                  borderTop: idx === 0 ? 'none' : '0.5px solid var(--tnf-border-1)',
                  background: 'transparent', border: 0, textAlign: 'left',
                }}>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontWeight: 700, color: idx === 0 ? 'var(--tnf-brand-orange)' : 'var(--tnf-fg-4)', width: 22 }}>{idx + 1}</div>
                  <Avatar initials={f.avatar_initials} size={36} gradient={isMe}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{f.name}{isMe && <span style={{ color: 'var(--tnf-fg-4)', fontWeight: 500, marginLeft: 4 }}>· {t('social.you')}</span>}</div>
                    <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 11, color: 'var(--tnf-fg-4)', marginTop: 2 }}>
                      {f.weekly_sessions} séances · streak {f.streak_days}j
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 14, fontWeight: 600 }}>{f.weekly_volume_kg.toLocaleString('fr-FR')}<span style={{ fontSize: 10, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>kg</span></div>
                </button>
              );
            })}
          </Card>
        )}

        <Card onClick={() => navigate('badges')}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Eyebrow>{t('social.badges')}</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)' }}>
              {badges.filter(b => b.unlocked_at).length} / {badges.length}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            {badges.slice(0, 4).map(b => (
              <div key={b.id} style={{
                flex: 1, padding: '12px 6px', borderRadius: 10,
                background: b.unlocked_at ? 'var(--tnf-gradient-soft)' : 'var(--tnf-surface-2)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                opacity: b.unlocked_at ? 1 : 0.5,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: b.unlocked_at ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-3)',
                  display: 'grid', placeItems: 'center', color: 'var(--tnf-fg-on-accent)',
                }}><IconFlame size={16}/></div>
                <div style={{ fontSize: 10, fontWeight: 600, textAlign: 'center', lineHeight: 1.2 }}>
                  {b.name.length > 12 ? b.name.slice(0, 11) + '…' : b.name}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Button full size="lg">{t('social.invite')}</Button>
      </div>
    </div>
  );
};
