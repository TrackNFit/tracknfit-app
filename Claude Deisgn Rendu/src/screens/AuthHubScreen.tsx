// src/screens/AuthHubScreen.tsx — Google / Apple / Email OTP / Password / Magic / Guest.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Button, ButtonGhost, ButtonTonal, TextField } from '../components/ui/tnf';
import { IconGoogle, IconApple } from '../components/ui/icons';
import { t } from '../core/i18n';

type Mode = 'hub' | 'email' | 'otp' | 'password';

export const AuthHubScreen: React.FC = () => {
  const [mode, setMode] = React.useState<Mode>('hub');
  const [email, setEmail] = React.useState('');
  const [code, setCode]   = React.useState('');
  const [password, setPassword] = React.useState('');
  const signInAs = useStore((s) => s.signInAs);
  const signInGuest = useStore((s) => s.signInGuest);
  const resetTo = useStore((s) => s.resetTo);

  const onSuccess = (first_name?: string) => {
    signInAs({ first_name: first_name || 'Toi', email });
    resetTo('profile_builder');
  };

  return (
    <div style={{
      position: 'absolute', inset: 0,
      padding: 'calc(var(--tnf-safe-top) + 24px) 24px calc(var(--tnf-safe-bottom) + 24px)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: 30, lineHeight: 1.08, letterSpacing: '-0.028em' }}>
          {t('auth.welcome_title')}
        </h1>
        <p style={{ marginTop: 12, color: 'var(--tnf-fg-3)' }}>{t('auth.welcome_sub')}</p>

        {mode === 'hub' && (
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ButtonTonal full size="lg" leading={<IconGoogle size={20}/>} onClick={() => onSuccess()}>{t('auth.google')}</ButtonTonal>
            <ButtonTonal full size="lg" leading={<IconApple size={20}/>} onClick={() => onSuccess()}>{t('auth.apple')}</ButtonTonal>
            <ButtonTonal full size="lg" onClick={() => setMode('email')}>{t('auth.email')}</ButtonTonal>
            <ButtonGhost full size="md" onClick={() => { signInGuest(); resetTo('profile_builder'); }}>{t('auth.guest')}</ButtonGhost>
          </div>
        )}

        {mode === 'email' && (
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <TextField label="E-mail" value={email} onChange={setEmail} type="email" placeholder="toi@exemple.com" autoFocus/>
            <Button full size="lg" disabled={!email.includes('@')} onClick={() => setMode('otp')}>{t('auth.magic_link')}</Button>
            <ButtonGhost full size="md" onClick={() => setMode('password')}>Utiliser un mot de passe</ButtonGhost>
            <ButtonGhost full size="md" onClick={() => setMode('hub')}>{t('common.back')}</ButtonGhost>
          </div>
        )}

        {mode === 'otp' && (
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p className="tnf-body-sm">{t('auth.otp_sub', { email })}</p>
            <TextField label={t('auth.otp_title')} value={code} onChange={setCode} type="tel" inputMode="numeric" placeholder="······" autoFocus/>
            <Button full size="lg" disabled={code.length < 4} onClick={() => onSuccess(email.split('@')[0])}>
              {t('common.continue')}
            </Button>
            <ButtonGhost full size="md" onClick={() => setMode('email')}>{t('common.back')}</ButtonGhost>
          </div>
        )}

        {mode === 'password' && (
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <TextField label="E-mail" value={email} onChange={setEmail} type="email"/>
            <TextField label={t('auth.password_label')} value={password} onChange={setPassword} type="password"/>
            <Button full size="lg" disabled={password.length < 4} onClick={() => onSuccess(email.split('@')[0])}>
              {t('common.continue')}
            </Button>
            <ButtonGhost full size="md" onClick={() => setMode('email')}>{t('common.back')}</ButtonGhost>
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--tnf-fg-4)' }}>
        En continuant, tu acceptes les{' '}
        <button onClick={() => useStore.getState().navigate('terms')} style={{ color: 'var(--tnf-fg-2)', textDecoration: 'underline', background: 'none', border: 0 }}>CGU</button>
        {' '}et la{' '}
        <button onClick={() => useStore.getState().navigate('privacy')} style={{ color: 'var(--tnf-fg-2)', textDecoration: 'underline', background: 'none', border: 0 }}>politique de confidentialité</button>.
      </div>
    </div>
  );
};
