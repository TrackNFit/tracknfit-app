const MGMT_TOKEN = process.env.SUPABASE_MANAGEMENT_TOKEN;
const PROJECT = process.env.SUPABASE_PROJECT_REF || 'lquvpjsaocgecuexzrty';

const otpHtml = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Ton code TrackNFit</title></head>
<body style="margin:0;padding:0;background:#F1F1F3;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;color:#0A0A0B;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F1F1F3;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="max-width:480px;background:#FFFFFF;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(10,10,11,0.06);">
<tr><td style="background:#0A0A0B;padding:28px 32px;"><div style="font-weight:800;font-size:18px;letter-spacing:0.18em;color:#FFFFFF;">TRACKNFIT</div></td></tr>
<tr><td style="padding:36px 32px 20px;">
<div style="font-size:11px;font-weight:700;letter-spacing:0.10em;text-transform:uppercase;color:#57575C;">CODE DE CONNEXION</div>
<h1 style="margin:8px 0 0;font-size:26px;font-weight:800;color:#0A0A0B;">Voici ton code</h1>
<p style="margin:14px 0 0;font-size:14px;line-height:1.5;color:#1F1F22;">Entre ce code dans l'app. Il expire dans 15 minutes.</p>
<div style="margin:28px 0 8px;padding:24px;background:#F7F7F8;border-radius:14px;text-align:center;">
<div style="font-family:'JetBrains Mono','SF Mono',Menlo,monospace;font-size:38px;font-weight:600;letter-spacing:0.32em;color:#0A0A0B;">{{ .Token }}</div>
</div>
<p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#57575C;">Tu n'as pas demande ce code ? Ignore cet e-mail.</p>
</td></tr>
<tr><td style="padding:18px 32px 28px;border-top:1px solid rgba(10,10,11,0.06);font-size:11px;color:#8A8A90;">&copy; TrackNFit</td></tr>
</table></td></tr></table></body></html>`;

const confirmHtml = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Confirme ton email</title></head>
<body style="margin:0;padding:0;background:#F1F1F3;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;color:#0A0A0B;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F1F1F3;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="max-width:480px;background:#FFFFFF;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(10,10,11,0.06);">
<tr><td style="background:#0A0A0B;padding:28px 32px;"><div style="font-weight:800;font-size:18px;letter-spacing:0.18em;color:#FFFFFF;">TRACKNFIT</div></td></tr>
<tr><td style="padding:36px 32px 20px;">
<h1 style="margin:0 0 16px;font-size:24px;font-weight:800;color:#0A0A0B;">Confirme ton adresse email</h1>
<p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#1F1F22;">Clique sur le lien ci-dessous pour confirmer ton compte TrackNFit.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td style="border-radius:999px;background:linear-gradient(135deg,#FF2D55 0%,#FF8A1A 100%);">
<a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:14px 28px;font-weight:600;font-size:15px;color:#FFFFFF;text-decoration:none;">Confirmer mon email</a>
</td></tr></table>
</td></tr>
<tr><td style="padding:18px 32px 28px;border-top:1px solid rgba(10,10,11,0.06);font-size:11px;color:#8A8A90;">&copy; TrackNFit</td></tr>
</table></td></tr></table></body></html>`;

const recoveryHtml = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Reinitialise ton mot de passe</title></head>
<body style="margin:0;padding:0;background:#F1F1F3;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;color:#0A0A0B;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F1F1F3;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="max-width:480px;background:#FFFFFF;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(10,10,11,0.06);">
<tr><td style="background:#0A0A0B;padding:28px 32px;"><div style="font-weight:800;font-size:18px;letter-spacing:0.18em;color:#FFFFFF;">TRACKNFIT</div></td></tr>
<tr><td style="padding:36px 32px 20px;">
<h1 style="margin:0 0 16px;font-size:24px;font-weight:800;color:#0A0A0B;">Reinitialise ton mot de passe</h1>
<p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#1F1F22;">Tu as demande la reinitialisation de ton mot de passe. Clique ci-dessous pour en choisir un nouveau.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td style="border-radius:999px;background:linear-gradient(135deg,#FF2D55 0%,#FF8A1A 100%);">
<a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:14px 28px;font-weight:600;font-size:15px;color:#FFFFFF;text-decoration:none;">Nouveau mot de passe</a>
</td></tr></table>
<p style="margin:18px 0 0;font-size:12px;color:#57575C;">Tu n'as pas demande cela ? Ignore cet e-mail.</p>
</td></tr>
<tr><td style="padding:18px 32px 28px;border-top:1px solid rgba(10,10,11,0.06);font-size:11px;color:#8A8A90;">&copy; TrackNFit</td></tr>
</table></td></tr></table></body></html>`;

const res = await fetch(
  `https://api.supabase.com/v1/projects/${PROJECT}/config/auth`,
  {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${MGMT_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mailer_subjects_magic_link: 'Ton code TrackNFit',
      mailer_subjects_confirmation: 'Confirme ton adresse email — TrackNFit',
      mailer_subjects_recovery: 'Reinitialise ton mot de passe — TrackNFit',
      mailer_templates_magic_link_content: otpHtml,
      mailer_templates_confirmation_content: confirmHtml,
      mailer_templates_recovery_content: recoveryHtml,
    }),
  }
);

const body = await res.json().catch(() => ({}));
if (!res.ok) { console.error('[FAIL]', body); process.exit(1); }
console.log('[OK] Email templates updated');
