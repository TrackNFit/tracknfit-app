const GH_TOKEN = process.env.GITHUB_TOKEN;

const res = await fetch('https://api.github.com/user/repos', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${GH_TOKEN}`,
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
  body: JSON.stringify({
    name: 'tracknfit-app',
    description: 'TrackNFit — Apple Clean Premium fitness tracker. React + TypeScript + Supabase + PWA',
    private: false,
    auto_init: false,
  }),
});

const data = await res.json();
if (res.ok) {
  console.log('[OK] Repo created:', data.html_url);
  console.log('CLONE_URL:', data.clone_url);
  console.log('SSH_URL:', data.ssh_url);
} else {
  console.error('[FAIL]', data.message, JSON.stringify(data.errors || ''));
}
