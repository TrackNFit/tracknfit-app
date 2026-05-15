// src/screens/SettingsScreen.tsx — All app settings + integrations + logout + delete.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader, Card, ListRow, Switch, Segmented, Eyebrow, ButtonDanger } from '../components/ui/tnf';
import { IconBell, IconSettings, IconShield, IconClose } from '../components/ui/icons';
import { t } from '../core/i18n';
import { setLocale } from '../core/i18n';
import type { Locale } from '../core/types';

export const SettingsScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  const navigate = useStore((s) => s.navigate);
  const askConfirm = useStore((s) => s.askConfirm);
  const signOut = useStore((s) => s.signOut);
  const language = useStore((s) => s.language);
  const setLanguage = useStore((s) => s.setLanguage);
  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const user = useStore((s) => s.user);

  const [notif, setNotif] = React.useState(true);
  const [haptic, setHaptic] = React.useState(true);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('settings.title')} back={goBack}/>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <Eyebrow style={{ marginBottom: 10 }}>APPARENCE</Eyebrow>
          <Segmented<'auto' | 'light' | 'dark'>
            value={theme} onChange={setTheme}
            options={[
              { id: 'auto',  label: t('settings.appearance_auto') },
              { id: 'light', label: t('settings.appearance_light') },
              { id: 'dark',  label: t('settings.appearance_dark') },
            ]}/>
        </div>

        <div>
          <Eyebrow style={{ marginBottom: 10 }}>LANGUE</Eyebrow>
          <Segmented<Locale>
            value={language} onChange={(l) => { setLanguage(l); setLocale(l); }}
            options={[{ id: 'fr', label: 'Français' }, { id: 'en', label: 'English' }]}/>
        </div>

        <div>
          <Eyebrow style={{ marginBottom: 10 }}>{t('settings.notifications').toUpperCase()}</Eyebrow>
          <Card style={{ padding: 0 }}>
            <ListRow leading={<IconBell size={20} style={{ color: 'var(--tnf-fg-3)' }}/>}
              title="Rappels de séance" trailing={<Switch checked={notif} onChange={setNotif}/>}
            />
            <ListRow leading={<IconSettings size={20} style={{ color: 'var(--tnf-fg-3)' }}/>}
              title="Vibrations (haptic)" trailing={<Switch checked={haptic} onChange={setHaptic}/>}
            />
            <ListRow title="Rappel poids hebdo" trailing={<Switch checked={true} onChange={() => {}}/>}/>
            <ListRow title="Notifications streak" trailing={<Switch checked={true} onChange={() => {}}/>}/>
          </Card>
        </div>

        <div>
          <Eyebrow style={{ marginBottom: 10 }}>UNITÉS</Eyebrow>
          <Card style={{ padding: 0 }}>
            <ListRow title="Poids & charges" subtitle="Kilogrammes (kg)" chevron/>
            <ListRow title="Mensurations" subtitle="Centimètres (cm)" chevron/>
            <ListRow title="Distance" subtitle="Kilomètres (km)" chevron/>
          </Card>
        </div>

        <div>
          <Eyebrow style={{ marginBottom: 10 }}>{t('settings.account').toUpperCase()}</Eyebrow>
          <Card style={{ padding: 0 }}>
            <ListRow title={t('settings.integrations')} subtitle="Apple Health · Garmin · Strava" chevron onClick={() => navigate('integrations')}/>
            <ListRow title={t('settings.privacy')}      chevron onClick={() => navigate('privacy')}/>
            <ListRow title="Conditions d'utilisation"   chevron onClick={() => navigate('terms')}/>
            <ListRow title={t('settings.help')}          chevron/>
            <ListRow title={t('settings.about')}         chevron/>
          </Card>
        </div>

        <Card style={{ padding: 0 }}>
          <ListRow
            destructive
            title={t('settings.logout')}
            onClick={() => askConfirm({
              title: t('settings.logout_confirm'),
              confirm_label: t('settings.logout'),
              destructive: true,
              onConfirm: signOut,
            })}
          />
        </Card>

        <button onClick={() => navigate('delete_account')} className="tnf-press" style={{
          background: 'transparent', border: 0,
          color: 'var(--tnf-danger)', padding: '12px 0', fontSize: 13, fontWeight: 500, textAlign: 'center',
        }}>{t('settings.delete_account')}</button>

        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--tnf-fg-4)', padding: '12px 0 24px' }}>
          TrackNFit V2 · build 2.0.0 · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
};
