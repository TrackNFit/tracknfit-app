// src/components/ErrorBoundary.tsx — global crash catcher with friendly fallback.

import React from 'react';
import { Button, ButtonGhost } from './ui/tnf';

interface State { hasError: boolean; message?: string }

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(err: Error): State {
    return { hasError: true, message: err.message };
  }
  componentDidCatch(err: Error, info: React.ErrorInfo) {
    // In production, ship to Sentry / Crashlytics.
    // eslint-disable-next-line no-console
    console.error('[TrackNFit] ErrorBoundary', err, info);
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={{
        position: 'fixed', inset: 0, background: 'var(--tnf-bg)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: 32, textAlign: 'center', gap: 12,
      }}>
        <h2>Quelque chose a planté.</h2>
        <p className="tnf-body-sm" style={{ maxWidth: 320 }}>
          On a été notifié. Tu peux relancer l'app ou écrire au coach.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <Button onClick={() => location.reload()}>Relancer</Button>
          <ButtonGhost>Signaler au coach</ButtonGhost>
        </div>
      </div>
    );
  }
}
