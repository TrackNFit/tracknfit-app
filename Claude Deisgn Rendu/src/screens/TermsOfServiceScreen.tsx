// src/screens/TermsOfServiceScreen.tsx — CGU.

import React from 'react';
import { useStore } from '../stores/useStore';
import { ScreenHeader } from '../components/ui/tnf';
import { t } from '../core/i18n';

export const TermsOfServiceScreen: React.FC = () => {
  const goBack = useStore((s) => s.goBack);
  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <ScreenHeader title={t('legal.terms_title')} eyebrow="LÉGAL" back={goBack}/>
      <div style={{ padding: '0 20px 20px', fontSize: 14, lineHeight: 1.6, color: 'var(--tnf-fg-2)' }}>
        <p style={{ color: 'var(--tnf-fg-4)', fontSize: 12 }}>
          {t('legal.last_updated', { date: '15 mai 2026' })}
        </p>

        <h3 style={{ marginTop: 18 }}>1. Acceptation</h3>
        <p style={{ marginTop: 6 }}>
          En utilisant TrackNFit, tu acceptes les présentes Conditions Générales d'Utilisation.
          Si tu n'es pas d'accord avec un point, ne crée pas de compte.
        </p>

        <h3 style={{ marginTop: 18 }}>2. Compte</h3>
        <p style={{ marginTop: 6 }}>
          Tu es responsable de la confidentialité de tes identifiants. Préviens-nous immédiatement
          en cas d'accès non autorisé. Une seule personne par compte.
        </p>

        <h3 style={{ marginTop: 18 }}>3. Abonnement Premium</h3>
        <p style={{ marginTop: 6 }}>
          Les abonnements (mensuel, annuel, à vie) sont facturés via l'App Store ou Google Play.
          Le renouvellement est automatique sauf annulation 24 h avant l'échéance. Les achats à vie
          sont liés à un compte unique et non transférables.
        </p>

        <h3 style={{ marginTop: 18 }}>4. Avertissement santé</h3>
        <p style={{ marginTop: 6 }}>
          TrackNFit n'est pas un dispositif médical. Les suggestions du coach IA sont indicatives.
          Consulte un professionnel de santé avant tout programme intensif, en cas de pathologie,
          ou de doute sur ta condition physique.
        </p>

        <h3 style={{ marginTop: 18 }}>5. Contenu utilisateur</h3>
        <p style={{ marginTop: 6 }}>
          Tu conserves la propriété de tes photos et données. En les partageant avec un ami,
          tu accordes uniquement à cet ami un droit de visualisation, jamais de redistribution.
        </p>

        <h3 style={{ marginTop: 18 }}>6. Résiliation</h3>
        <p style={{ marginTop: 6 }}>
          Tu peux résilier ton compte à tout moment depuis Paramètres → Supprimer mon compte.
          Nous pouvons suspendre un compte en cas de fraude, abus, ou violation des CGU.
        </p>

        <h3 style={{ marginTop: 18 }}>7. Droit applicable</h3>
        <p style={{ marginTop: 6 }}>
          Droit français. Tribunal compétent en cas de litige : Paris.
        </p>
      </div>
    </div>
  );
};
