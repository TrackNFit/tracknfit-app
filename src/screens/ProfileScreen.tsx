// src/screens/ProfileScreen.tsx — User header, premium upsell, quick links.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Card, Eyebrow, Avatar, ListRow, Button } from '../components/ui/tnf';
import { IconChevron, IconRuler, IconHeart, IconShield, IconSparkles, IconSettings, IconCamera } from '../components/ui/icons';
import { t } from '../core/i18n';

export const ProfileScreen: React.FC = () => {
  const user = useStore((s) => s.user);
  const navigate = useStore((s) => s.navigate);
  const openSheet = useStore((s) => s.openSheet);

  return (
    <div style={{
      position: 'absolute', inset: 0, overflowY: 'auto',
      paddingBottom: 'calc(var(--tnf-tabbar-h) + var(--tnf-tabbar-bottom) + 24px)',
    }}>
      <div style={{ padding: 'var(--tnf-header-top) 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div><Eyebrow>COMPTE</Eyebrow><h1 style={{ marginTop: 4 }}>Profil</h1></div>
        <button onClick={() => navigate('settings')} className="tnf-press" style={{
          width: 40, height: 40, borderRadius: '50%', border: 0,
          background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center', color: 'var(--tnf-fg-1)',
        }}><IconSettings size={20}/></button>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* User card */}
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar initials={user?.avatar_initials || 'TO'} size={56}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{user?.first_name || 'Toi'}</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>
                {user?.guest ? 'Mode invité' : (user?.email || 'Membre TrackNFit')}
              </div>
            </div>
            {!user?.premium && (
              <button onClick={() => openSheet('paywall')} className="tnf-press" style={{
                padding: '6px 12px', borderRadius: 999, border: 0,
                background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
                fontSize: 11, fontWeight: 700, letterSpacing: '0.04em',
              }}>PRO</button>
            )}
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
            marginTop: 16, paddingTop: 16, borderTop: '0.5px solid var(--tnf-border-1)',
          }}>
            {[
              ['Poids',  user?.weight_kg?.toString() || '—', 'kg'],
              ['Taille', user?.height_cm?.toString() || '—', 'cm'],
              ['Niveau', user?.level === 'avance' ? 'Avancé' : user?.level === 'intermediaire' ? 'Inter.' : user?.level === 'debutant' ? 'Déb.' : '—', ''],
              ['Séances/sem', user?.weekly_frequency?.toString() || '—', ''],
            ].map(([k, v, u]) => (
              <div key={k}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--tnf-fg-4)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{k}</div>
                <div style={{ marginTop: 2, fontFamily: 'var(--tnf-font-mono)', fontSize: 15, fontWeight: 600 }}>
                  {v}{u && <span style={{ fontSize: 10, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>{u}</span>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Premium upsell */}
        {!user?.premium && (
          <Card dark onClick={() => openSheet('paywall')} style={{
            padding: 0, overflow: 'hidden', position: 'relative',
          }}>
            <div style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <IconSparkles size={18} style={{ color: 'var(--tnf-brand-orange)' }}/>
                <Eyebrow dark>TRACKNFIT PRO</Eyebrow>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 10, letterSpacing: '-0.022em', lineHeight: 1.15 }}>Débloque le coach complet.</div>
              <div style={{ fontSize: 13, color: 'var(--tnf-fg-on-dark-soft)', marginTop: 6, lineHeight: 1.45 }}>
                IA, modèles illimités, nutrition, classement amis.
              </div>
              <div style={{
                marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '10px 16px', borderRadius: 999,
                background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
                fontSize: 13, fontWeight: 700, letterSpacing: '-0.01em',
                boxShadow: 'var(--tnf-shadow-accent)',
              }}>À partir de €4.99/mois<IconChevron size={14} stroke={2.5}/></div>
            </div>
            <div aria-hidden style={{
              position: 'absolute', right: -50, top: -50, width: 180, height: 180,
              borderRadius: '50%', background: 'var(--tnf-halo-accent)',
              pointerEvents: 'none',
            }}/>
            <div aria-hidden style={{
              position: 'absolute', right: 30, bottom: -60, width: 140, height: 140,
              borderRadius: '50%', background: 'var(--tnf-halo-warm)',
              pointerEvents: 'none',
            }}/>
          </Card>
        )}

        {/* Quick links */}
        <Card style={{ padding: 0 }}>
          <ListRow leading={<IconRuler size={20} style={{ color: 'var(--tnf-fg-3)' }}/>} title="Mensurations" trailing={<span style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)' }}>82.4 kg</span>} chevron onClick={() => navigate('body_metrics')}/>
          <ListRow leading={<IconHeart size={20} style={{ color: 'var(--tnf-fg-3)' }}/>} title="Santé & blessures" chevron onClick={() => navigate('health')}/>
          <ListRow leading={<IconCamera size={20} style={{ color: 'var(--tnf-fg-3)' }}/>} title="Photos" chevron onClick={() => navigate('photos')}/>
          <ListRow leading={<IconShield size={20} style={{ color: 'var(--tnf-fg-3)' }}/>} title="Confidentialité" chevron onClick={() => navigate('privacy')}/>
          <ListRow leading={<IconSparkles size={20} style={{ color: 'var(--tnf-fg-3)' }}/>} title={t('ai.title')} chevron onClick={() => navigate('ai_coach')}/>
        </Card>

        <Button full onClick={() => navigate('settings')}>{t('settings.title')}</Button>
      </div>
    </div>
  );
};
