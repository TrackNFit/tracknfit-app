# TrackNFit V2 — Guide d'intégration backend

Ce document explique à Claude Code (ou tout dev backend) comment câbler le front à un backend (Supabase, Node + Postgres, etc.). **Toute la logique métier vit dans le store Zustand** : il suffit de remplacer les actions par des appels API conservant la même forme.

## 1. Stack côté front

- **React 18 + TypeScript**
- **Zustand 4** (state global + persistance localStorage)
- **Vite** (recommandé) — `npm create vite@latest -- --template react-ts`
- **Pas de routeur tiers** : la pile de navigation iOS-like vit dans `src/stores/useStore.ts`. Si tu préfères React Router, mappe chaque `RouteName` à une URL.

## 2. Arborescence des sources

```
src/
  core/
    colors_and_type.css      tokens + reset global (à importer dans main.tsx)
    types.ts                 modèles de données partagés (User, Session, Exercise…)
    i18n-master.json         clés FR + EN
    i18n.ts                  helper t() / setLocale()
    AppRouter.tsx            stack iOS, monte chaque écran selon useStore.stack
  components/
    ui/                      atomes (tnf.tsx, icons.tsx, MuscleMap.tsx, …)
    sheets/                  modales globales (Paywall, AI, Confirm, Permission, Warmup)
    TabBar.tsx, RestPill.tsx, ErrorBoundary.tsx
  screens/                   1 écran = 1 fichier
  stores/useStore.ts         état global + actions (point unique à brancher)
  data/exercises.ts          DB d'exercices seed (à remplacer par API ExerciseDB)
```

## 3. Boot

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './core/colors_and_type.css';
import { AppRouter } from './core/AppRouter';
import { useStore } from './stores/useStore';

// Auto online/offline
window.addEventListener('online',  () => useStore.getState().setOnline(true));
window.addEventListener('offline', () => useStore.getState().setOnline(false));

ReactDOM.createRoot(document.getElementById('root')!).render(<AppRouter/>);
```

## 4. Mapping store → backend

Tu vas remplacer les actions du store (`signInAs`, `startSession`, `finishSession`, `logBodyMetric`, etc.) par des appels HTTP. **La signature reste identique** : remplace simplement le corps de chaque action.

### Auth (Supabase Auth, AWS Cognito, Firebase…)
| Action store | Endpoint backend |
|---|---|
| `signInAs(partial)` | `POST /auth/signin` ou `signInWithOtp`, retourne user → `set({user})` |
| `signInGuest()` | local, crée user `{guest:true}` |
| `signOut()` | `POST /auth/signout` puis `set({user:null})` |
| `completeProfile(patch)` | `PATCH /users/me` |
| `deleteAccount()` | `DELETE /users/me` puis purge locale |

### Sessions
| Action | Endpoint |
|---|---|
| `startSession(type, title)` | local (la séance reste locale tant qu'elle est en cours) |
| `addExerciseToSession`, `addSet`, `updateSet`, `toggleSetDone` | local |
| `finishSession(notes)` | `POST /sessions` avec l'objet `Session` complet |
| Historique d'affichage | `GET /sessions?limit=20` au mount du Home/Calendar |

### Body Metrics
| Action | Endpoint |
|---|---|
| `logBodyMetric(m)` | `POST /body-metrics` |
| Liste | `GET /body-metrics?since=…` |

### Injuries
| Action | Endpoint |
|---|---|
| `logInjury(i)` | `POST /injuries` |
| `resolveInjury(id)` | `PATCH /injuries/:id { resolved:true }` |

### Nutrition
| Action | Endpoint |
|---|---|
| `logMeal(m)` | `POST /nutrition/meals` |
| `logWater(ml)` | `POST /nutrition/water` |

### AI Coach
| Action | Endpoint |
|---|---|
| `sendChatMessage(text)` | `POST /ai/chat` (streaming SSE recommandé) — retourne `{messages, tool_calls}` |
| `applyAiTool(chat_id, idx)` | `POST /ai/tool/apply` — exécute le tool côté backend |

### Premium / Paywall
| Action | Endpoint |
|---|---|
| `setPremium(true)` | callback IAP (RevenueCat / App Store / Play) → `POST /billing/webhook` côté backend → `GET /me` rafraîchit l'état |

## 5. Schéma Postgres minimal

```sql
create table users (
  id              uuid primary key,
  email           text unique,
  first_name      text not null,
  avatar_initials text,
  gender          text,
  birthday        date,
  height_cm       int,
  weight_kg       numeric,
  goal            text,
  level           text,
  weekly_frequency int,
  equipment       text[],
  injuries        text[],
  unit            text default 'metric',
  language        text default 'fr',
  premium         boolean default false,
  created_at      timestamptz default now()
);

create table sessions (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  type            text not null,
  title           text not null,
  started_at      timestamptz not null,
  ended_at        timestamptz,
  duration_s      int not null,
  total_volume_kg numeric not null default 0,
  pr_count        int not null default 0,
  notes           text,
  template_id     uuid,
  posing_photo    text
);

create table exercise_logs (
  id              uuid primary key,
  session_id      uuid references sessions(id) on delete cascade,
  exercise_id     text not null,
  exercise_name   text not null,
  superset_group  int,
  notes           text,
  order_idx       int not null
);

create table workout_sets (
  id               uuid primary key,
  exercise_log_id  uuid references exercise_logs(id) on delete cascade,
  type             text not null,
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
  done             boolean default false,
  is_pr            boolean default false,
  done_at          timestamptz,
  order_idx        int not null
);

create table body_metrics (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  date            timestamptz default now(),
  unit            text default 'metric',
  weight_kg numeric, body_fat_pct numeric, bmi numeric,
  neck_cm numeric, shoulders_cm numeric, chest_cm numeric,
  waist_cm numeric, hips_cm numeric,
  biceps_l_cm numeric, biceps_r_cm numeric,
  forearm_l_cm numeric, forearm_r_cm numeric,
  thigh_l_cm numeric, thigh_r_cm numeric,
  calf_l_cm numeric, calf_r_cm numeric
);

create table injuries (
  id          uuid primary key,
  user_id     uuid references users(id) on delete cascade,
  zone        text not null,
  pain_level  int not null,
  date        timestamptz default now(),
  notes       text,
  resolved    boolean default false
);

create table meals (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  date            date not null,
  meal            text not null,
  label           text not null,
  kcal            int not null,
  proteins_g      numeric,
  carbs_g         numeric,
  fats_g          numeric,
  ts              timestamptz default now()
);

create table photos (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  date            timestamptz default now(),
  uri             text not null,
  session_id      uuid references sessions(id)
);

create table friendships (
  user_a    uuid references users(id) on delete cascade,
  user_b    uuid references users(id) on delete cascade,
  status    text default 'accepted',
  primary key (user_a, user_b)
);

create table badges (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  badge_key       text not null,
  unlocked_at     timestamptz default now()
);

create table chat_messages (
  id              uuid primary key,
  user_id         uuid references users(id) on delete cascade,
  from_role       text not null,
  text            text not null,
  ts              timestamptz default now(),
  tool_calls      jsonb
);
```

## 6. Endpoints REST recommandés

```
POST   /auth/signin          { method, email, otp_code? }       → { user, token }
POST   /auth/signout
PATCH  /users/me
DELETE /users/me

GET    /sessions?limit&cursor
POST   /sessions             body = Session
GET    /sessions/:id
DELETE /sessions/:id

POST   /body-metrics         body = BodyMetric
GET    /body-metrics?since

POST   /injuries
PATCH  /injuries/:id

POST   /nutrition/meals
GET    /nutrition/today
POST   /nutrition/water

GET    /exercises?q&muscle    proxy ExerciseDB

POST   /ai/chat               { message } → SSE stream
POST   /ai/tools/:name        body = AiToolCall.args

POST   /friends/invite        { email }
GET    /friends/leaderboard?period=week

POST   /billing/checkout      { plan } → { url }
POST   /billing/webhook       (RevenueCat / App Store)
```

## 7. Sécurité & en-têtes (vercel.json)

Voir `handoff/vercel.json`. Headers attendus : CSP stricte, HSTS, X-Content-Type-Options, Permissions-Policy.

## 8. PWA

- `assets/manifest.json` fourni — colle-le à la racine de la build.
- Service worker : Workbox `generateSW` mode, cache strategies :
  - `NetworkFirst` pour `/api/`
  - `CacheFirst` pour `/assets/` et fonts
  - `StaleWhileRevalidate` pour HTML
- Le store persiste tout en localStorage via Zustand → reprise hors-ligne immédiate.

## 9. Notifications push

- Web Push (VAPID) + service worker.
- Côté serveur, scheduler hebdo qui envoie :
  - **Rappel séance** (J-0 matin selon planning)
  - **Rappel poids** (chaque lundi matin)
  - **Streak** (notif soir si rien tracké et streak en jeu)
  - **Rapport hebdo** (lundi 8h, e-mail uniquement)
  - **Reprise** (J+7 d'inactivité)
- Côté iOS natif (wrapping Capacitor / Tauri), passe par APNS.

## 10. Suite de tests minimum

- E2E : Onboarding → Auth → Profile Builder → Home → start session → finish.
- Unit : `useStore` (toggleSetDone calcule volume, finishSession set total_volume_kg).
- Visual regression : registrer chaque écran via Playwright pour `/screen/:name`.

## 11. Migration depuis V1

L'ancienne app utilise déjà la même typologie d'exercices (`primary_muscles`, `equipment`). Tu peux mapper 1:1.
Pour les anciennes séances, recalcule `total_volume_kg` à l'import.
