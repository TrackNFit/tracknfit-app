// src/screens/PrivacyPolicyScreen.tsx — GDPR-friendly privacy policy text.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const PrivacyPolicyScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('legal.privacy_title')} eyebrow="LÉGAL" back={goBack}/>
      <div style={{ padding: '0 20px 20px', fontSize: 14, lineHeight: 1.6, color: 'var(--tnf-fg-2)' }}>
        <p style={{ color: 'var(--tnf-fg-4)', fontSize: 12 }}>
          {t('legal.last_updated', { date: '15 mai 2026' })}
        </p>

        <h3 style={{ marginTop: 18 }}>1. Données collectées</h3>
        <p style={{ marginTop: 6 }}>
          TrackNFit collecte uniquement les données nécessaires à ton suivi : profil (prénom, taille, poids, objectif),
          historique de séances, mensurations, photos de progression, et messages échangés avec le coach IA.
        </p>

        <h3 style={{ marginTop: 18 }}>2. Stockage</h3>
        <p style={{ marginTop: 6 }}>
          Tes données sont stockées en local (Dexie / IndexedDB) et synchronisées chiffrées vers nos serveurs en Europe.
          Les photos restent sur ton appareil par défaut.
        </p>

        <h3 style={{ marginTop: 18 }}>3. Partage</h3>
        <p style={{ marginTop: 6 }}>
          Aucune donnée n'est revendue. Le coach IA opère sur un fournisseur conforme RGPD et reçoit uniquement
          les données nécessaires à la réponse (séances, mensurations agrégées). Les amis ne voient que ce que
          tu choisis de partager (volume, PR).
        </p>

        <h3 style={{ marginTop: 18 }}>4. Tes droits (RGPD)</h3>
        <p style={{ marginTop: 6 }}>
          Tu peux à tout moment exporter tes données (Paramètres → Compte → Exporter), demander leur
          rectification, ou supprimer définitivement ton compte. La suppression est irréversible et
          purge l'intégralité de tes données dans les 30 jours.
        </p>

        <h3 style={{ marginTop: 18 }}>5. Contact</h3>
        <p style={{ marginTop: 6 }}>
          Pour toute question relative aux données personnelles : privacy@tracknfit.app
        </p>

        <h3 style={{ marginTop: 18 }}>6. Cookies & analytics</h3>
        <p style={{ marginTop: 6 }}>
          TrackNFit n'utilise aucun cookie publicitaire. Les analytics produit (anonymisés) servent uniquement
          à améliorer l'app. Tu peux désactiver ce suivi dans Paramètres → Confidentialité.
        </p>
      </div>
    </div>
  );
};
