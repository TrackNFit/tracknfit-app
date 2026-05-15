// Supabase Edge Function: send-welcome-email
// Called after profile creation to send a branded welcome email via Resend.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email, first_name } = await req.json();
    const RESEND_KEY = Deno.env.get('RESEND_API_KEY')!;

    const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#F1F1F3;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F1F1F3;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;background:#FFFFFF;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(10,10,11,0.06);">
<tr><td style="background:#0A0A0B;padding:32px;"><div style="font-weight:800;font-size:22px;letter-spacing:0.18em;color:#FFFFFF;">TRACKNFIT</div></td></tr>
<tr><td style="padding:36px 32px 16px;">
<div style="font-size:11px;font-weight:700;letter-spacing:0.10em;text-transform:uppercase;color:#57575C;">BIENVENUE</div>
<h1 style="margin:8px 0 0;font-size:28px;font-weight:800;color:#0A0A0B;">Salut ${first_name}. On a hâte de te voir progresser.</h1>
<p style="margin:16px 0 0;font-size:15px;line-height:1.55;color:#1F1F22;">Ton compte est créé. TrackNFit va t'aider à suivre chaque série, chaque répétition, et chaque centimètre de progression.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
<tr><td style="border-radius:999px;background:linear-gradient(135deg,#FF2D55 0%,#FF8A1A 100%);">
<a href="https://tracknfit.fr" style="display:inline-block;padding:14px 28px;font-weight:600;font-size:15px;color:#FFFFFF;text-decoration:none;">Lancer ma première séance</a>
</td></tr></table>
</td></tr>
<tr><td style="padding:24px 32px;border-top:1px solid rgba(10,10,11,0.06);font-size:11px;color:#8A8A90;">&copy; TrackNFit · Paris, France</td></tr>
</table></td></tr></table></body></html>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'TrackNFit <noreply@tracknfit.fr>',
        to: [email],
        subject: `Bienvenue sur TrackNFit, ${first_name}`,
        html,
      }),
    });

    const data = await res.json();
    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Failed' }), {
      status: 500, headers: corsHeaders,
    });
  }
});
