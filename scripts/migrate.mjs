// scripts/migrate.mjs — Runs all SQL migrations against Supabase via management API
// Usage: SUPABASE_PROJECT_REF=xxx SUPABASE_MANAGEMENT_TOKEN=sbp_xxx node scripts/migrate.mjs

const PROJECT_REF = process.env.SUPABASE_PROJECT_REF || 'lquvpjsaocgecuexzrty';
const MANAGEMENT_TOKEN = process.env.SUPABASE_MANAGEMENT_TOKEN;

async function runSql(label, sql) {
  const res = await fetch(
    `https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MANAGEMENT_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: sql }),
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error(`[FAIL] ${label}:`, body);
    return false;
  }
  console.log(`[OK]   ${label}`);
  return true;
}

const migrations = [
  // ── PROFILES ──────────────────────────────────────────────────
  ['profiles table', `
    create table if not exists public.profiles (
      id              uuid primary key references auth.users(id) on delete cascade,
      email           text,
      first_name      text not null default '',
      avatar_initials text not null default 'NV',
      gender          text,
      birthday        date,
      height_cm       int,
      weight_kg       numeric,
      goal            text,
      level           text,
      weekly_frequency int,
      equipment       text[],
      injuries        text[],
      unit            text not null default 'metric',
      language        text not null default 'fr',
      premium         boolean not null default false,
      created_at      timestamptz not null default now(),
      updated_at      timestamptz not null default now()
    );
  `],

  // ── SESSIONS ──────────────────────────────────────────────────
  ['sessions table', `
    create table if not exists public.sessions (
      id              uuid primary key default gen_random_uuid(),
      user_id         uuid not null references public.profiles(id) on delete cascade,
      type            text not null,
      title           text not null,
      started_at      timestamptz not null,
      ended_at        timestamptz,
      duration_s      int not null default 0,
      total_volume_kg numeric not null default 0,
      pr_count        int not null default 0,
      notes           text,
      template_id     uuid,
      posing_photo    text,
      created_at      timestamptz not null default now()
    );
    create index if not exists sessions_user_id_idx on public.sessions(user_id);
    create index if not exists sessions_started_at_idx on public.sessions(started_at desc);
  `],

  // ── EXERCISE_LOGS ─────────────────────────────────────────────
  ['exercise_logs table', `
    create table if not exists public.exercise_logs (
      id              uuid primary key default gen_random_uuid(),
      session_id      uuid not null references public.sessions(id) on delete cascade,
      exercise_id     text not null,
      exercise_name   text not null,
      superset_group  int,
      notes           text,
      order_idx       int not null default 0
    );
    create index if not exists exercise_logs_session_id_idx on public.exercise_logs(session_id);
  `],

  // ── WORKOUT_SETS ──────────────────────────────────────────────
  ['workout_sets table', `
    create table if not exists public.workout_sets (
      id               uuid primary key default gen_random_uuid(),
      exercise_log_id  uuid not null references public.exercise_logs(id) on delete cascade,
      type             text not null default 'normal',
      weight_kg        numeric,
      reps             int,
      rpe              numeric,
      tempo            text,
      rest_s           int,
      duration_s       int,
      side             text,
      machine_setting  text,
      assistance_kg    numeric,
      bands            text,
      notes            text,
      done             boolean not null default false,
      is_pr            boolean not null default false,
      done_at          timestamptz,
      order_idx        int not null default 0
    );
    create index if not exists workout_sets_log_id_idx on public.workout_sets(exercise_log_id);
  `],

  // ── BODY_METRICS ──────────────────────────────────────────────
  ['body_metrics table', `
    create table if not exists public.body_metrics (
      id              uuid primary key default gen_random_uuid(),
      user_id         uuid not null references public.profiles(id) on delete cascade,
      date            timestamptz not null default now(),
      unit            text not null default 'metric',
      weight_kg       numeric,
      body_fat_pct    numeric,
      bmi             numeric,
      neck_cm         numeric, shoulders_cm numeric, chest_cm numeric,
      waist_cm        numeric, hips_cm numeric,
      biceps_l_cm     numeric, biceps_r_cm numeric,
      forearm_l_cm    numeric, forearm_r_cm numeric,
      thigh_l_cm      numeric, thigh_r_cm numeric,
      calf_l_cm       numeric, calf_r_cm numeric
    );
    create index if not exists body_metrics_user_date_idx on public.body_metrics(user_id, date desc);
  `],

  // ── INJURIES ──────────────────────────────────────────────────
  ['injuries table', `
    create table if not exists public.injuries (
      id          uuid primary key default gen_random_uuid(),
      user_id     uuid not null references public.profiles(id) on delete cascade,
      zone        text not null,
      pain_level  int not null check (pain_level between 1 and 10),
      date        timestamptz not null default now(),
      notes       text,
      resolved    boolean not null default false
    );
  `],

  // ── MEALS ─────────────────────────────────────────────────────
  ['meals table', `
    create table if not exists public.meals (
      id          uuid primary key default gen_random_uuid(),
      user_id     uuid not null references public.profiles(id) on delete cascade,
      date        date not null,
      meal        text not null,
      label       text not null,
      kcal        int not null,
      proteins_g  numeric, carbs_g numeric, fats_g numeric,
      ts          timestamptz not null default now()
    );
    create index if not exists meals_user_date_idx on public.meals(user_id, date desc);
  `],

  // ── PHOTOS ────────────────────────────────────────────────────
  ['photos table', `
    create table if not exists public.photos (
      id          uuid primary key default gen_random_uuid(),
      user_id     uuid not null references public.profiles(id) on delete cascade,
      date        timestamptz not null default now(),
      uri         text not null,
      session_id  uuid references public.sessions(id) on delete set null
    );
  `],

  // ── FRIENDSHIPS ───────────────────────────────────────────────
  ['friendships table', `
    create table if not exists public.friendships (
      user_a    uuid not null references public.profiles(id) on delete cascade,
      user_b    uuid not null references public.profiles(id) on delete cascade,
      status    text not null default 'accepted',
      created_at timestamptz not null default now(),
      primary key (user_a, user_b)
    );
  `],

  // ── USER_BADGES ───────────────────────────────────────────────
  ['user_badges table', `
    create table if not exists public.user_badges (
      id          uuid primary key default gen_random_uuid(),
      user_id     uuid not null references public.profiles(id) on delete cascade,
      badge_key   text not null,
      unlocked_at timestamptz not null default now(),
      unique(user_id, badge_key)
    );
  `],

  // ── RLS — Enable ──────────────────────────────────────────────
  ['enable RLS on all tables', `
    alter table public.profiles      enable row level security;
    alter table public.sessions      enable row level security;
    alter table public.exercise_logs enable row level security;
    alter table public.workout_sets  enable row level security;
    alter table public.body_metrics  enable row level security;
    alter table public.injuries      enable row level security;
    alter table public.meals         enable row level security;
    alter table public.photos        enable row level security;
    alter table public.friendships   enable row level security;
    alter table public.user_badges   enable row level security;
  `],

  // ── RLS — Policies ────────────────────────────────────────────
  ['RLS policies profiles', `
    drop policy if exists "profiles_self" on public.profiles;
    create policy "profiles_self" on public.profiles
      using (auth.uid() = id) with check (auth.uid() = id);
  `],
  ['RLS policies sessions', `
    drop policy if exists "sessions_owner" on public.sessions;
    create policy "sessions_owner" on public.sessions
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],
  ['RLS policies exercise_logs', `
    drop policy if exists "exercise_logs_owner" on public.exercise_logs;
    create policy "exercise_logs_owner" on public.exercise_logs
      using (exists (select 1 from public.sessions s where s.id = session_id and s.user_id = auth.uid()));
  `],
  ['RLS policies workout_sets', `
    drop policy if exists "workout_sets_owner" on public.workout_sets;
    create policy "workout_sets_owner" on public.workout_sets
      using (exists (
        select 1 from public.exercise_logs el
        join public.sessions s on s.id = el.session_id
        where el.id = exercise_log_id and s.user_id = auth.uid()
      ));
  `],
  ['RLS policies body_metrics', `
    drop policy if exists "body_metrics_owner" on public.body_metrics;
    create policy "body_metrics_owner" on public.body_metrics
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],
  ['RLS policies injuries', `
    drop policy if exists "injuries_owner" on public.injuries;
    create policy "injuries_owner" on public.injuries
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],
  ['RLS policies meals', `
    drop policy if exists "meals_owner" on public.meals;
    create policy "meals_owner" on public.meals
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],
  ['RLS policies photos', `
    drop policy if exists "photos_owner" on public.photos;
    create policy "photos_owner" on public.photos
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],
  ['RLS policies user_badges', `
    drop policy if exists "badges_owner" on public.user_badges;
    create policy "badges_owner" on public.user_badges
      using (auth.uid() = user_id) with check (auth.uid() = user_id);
  `],

  // ── trigger: auto-create profile on signup ────────────────────
  ['trigger handle_new_user', `
    create or replace function public.handle_new_user()
    returns trigger language plpgsql security definer as $$
    begin
      insert into public.profiles (id, email, first_name, avatar_initials)
      values (new.id, new.email, '', 'NV')
      on conflict (id) do nothing;
      return new;
    end;
    $$;

    drop trigger if exists on_auth_user_created on auth.users;
    create trigger on_auth_user_created
      after insert on auth.users
      for each row execute procedure public.handle_new_user();
  `],

  // ── updated_at trigger ────────────────────────────────────────
  ['updated_at trigger', `
    create or replace function public.set_updated_at()
    returns trigger language plpgsql as $$
    begin new.updated_at = now(); return new; end;
    $$;
    drop trigger if exists set_profiles_updated_at on public.profiles;
    create trigger set_profiles_updated_at
      before update on public.profiles
      for each row execute procedure public.set_updated_at();
  `],
];

// Run migrations sequentially
let ok = 0;
let fail = 0;
for (const [label, sql] of migrations) {
  const success = await runSql(label, sql);
  if (success) ok++; else fail++;
}

console.log(`\nMigrations: ${ok} OK / ${fail} FAILED`);
if (fail > 0) process.exit(1);
