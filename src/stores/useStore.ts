// src/stores/useStore.ts
// Global Zustand store: user, navigation, active session, timers, body metrics,
// nutrition, social, AI chat. Persists to localStorage so the prototype "remembers"
// without a backend.

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  User, Session, ExerciseLog, WorkoutSet, BodyMetric, Injury,
  NutritionDay, MealEntry, Friend, Badge, ChatMessage, Exercise,
  Locale, SetType,
} from '../core/types';

// ---------- Navigation ----------
export type RouteName =
  | 'splash' | 'onboarding' | 'auth' | 'profile_builder' | 'profile_loader'
  | 'home' | 'calendar' | 'analytics' | 'profile' | 'settings'
  | 'session_type' | 'exercise_picker' | 'active_session' | 'session_summary'
  | 'exercise_detail'
  | 'body_metrics' | 'body_metric_input' | 'health' | 'photos'
  | 'nutrition' | 'shopping_list'
  | 'social' | 'friend_profile' | 'badges'
  | 'ai_coach'
  | 'integrations' | 'privacy' | 'terms' | 'delete_account'
  | 'offline' | 'not_found';

export interface RouteFrame {
  name: RouteName;
  params?: Record<string, unknown>;
  ts: number;
}

// ---------- Sheets (modales globales) ----------
export type SheetName = 'paywall' | 'ai_coach' | 'confirm' | 'permission' | 'warmup' | null;

export interface ConfirmIntent {
  title: string;
  message?: string;
  confirm_label?: string;
  cancel_label?: string;
  destructive?: boolean;
  onConfirm?: () => void;
}

// ---------- Store ----------
interface AppState {
  // Boot
  hydrated: boolean;
  language: Locale;

  // User / auth
  user: User | null;
  onboarded: boolean;
  isOnline: boolean;
  theme: 'auto' | 'light' | 'dark';

  // Navigation stack
  stack: RouteFrame[];

  // Active session
  active_session: Session | null;
  rest_timer_until: number | null;        // epoch ms

  // History
  sessions: Session[];

  // Body
  body_metrics: BodyMetric[];
  injuries: Injury[];
  photos: { id: string; date: number; uri: string; session_id?: string }[];

  // Nutrition
  nutrition: Record<string, NutritionDay>;  // by YYYY-MM-DD

  // Social
  friends: Friend[];
  badges: Badge[];

  // AI Coach
  chat: ChatMessage[];

  // UI state — sheets
  sheet: SheetName;
  sheet_payload: unknown;
  confirm: ConfirmIntent | null;

  // ----- Actions -----
  setLanguage: (l: Locale) => void;
  setTheme: (t: 'auto' | 'light' | 'dark') => void;
  setOnline: (b: boolean) => void;

  navigate: (name: RouteName, params?: Record<string, unknown>) => void;
  goBack: () => void;
  resetTo: (name: RouteName, params?: Record<string, unknown>) => void;
  current: () => RouteFrame;

  signInGuest: () => void;
  signInAs: (partial: Partial<User>) => void;
  completeProfile: (patch: Partial<User>) => void;
  signOut: () => void;
  deleteAccount: () => void;

  startSession: (type: Session['type'], title?: string) => void;
  addExerciseToSession: (ex: Exercise) => void;
  removeExerciseFromSession: (logId: string) => void;
  addSet: (logId: string, setType?: SetType) => void;
  updateSet: (logId: string, setId: string, patch: Partial<WorkoutSet>) => void;
  toggleSetDone: (logId: string, setId: string) => void;
  startRest: (seconds: number) => void;
  stopRest: () => void;
  finishSession: (notes?: string) => Session | null;
  abandonSession: () => void;

  logBodyMetric: (m: Partial<BodyMetric>) => void;
  logInjury: (i: Partial<Injury>) => void;
  resolveInjury: (id: string) => void;

  logMeal: (m: Omit<MealEntry, 'id' | 'ts'>) => void;
  logWater: (ml: number) => void;

  sendChatMessage: (text: string) => void;
  applyAiTool: (chat_id: string, tool_idx: number) => void;

  openSheet: (s: SheetName, payload?: unknown) => void;
  closeSheet: () => void;
  askConfirm: (intent: ConfirmIntent) => void;
  resolveConfirm: (ok: boolean) => void;

  setPremium: (b: boolean) => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);
const today = () => new Date().toISOString().slice(0, 10);

// Seed friends + badges so the UI isn't empty on first run.
const seedFriends: Friend[] = [
  { id: 'f1', name: 'Maxime',   avatar_initials: 'MX', weekly_volume_kg: 32100, weekly_sessions: 5, streak_days: 14 },
  { id: 'f2', name: 'Léa',      avatar_initials: 'LA', weekly_volume_kg: 28640, weekly_sessions: 4, streak_days: 21 },
  { id: 'f3', name: 'Yanis',    avatar_initials: 'YN', weekly_volume_kg: 26120, weekly_sessions: 4, streak_days: 7  },
];
const seedBadges: Badge[] = [
  { id: 'b1', name: 'Première séance',   description: 'Tu as terminé ta première séance.',     icon: 'check',   unlocked_at: Date.now() - 86400_000 * 30 },
  { id: 'b2', name: 'Semaine pleine',    description: '5 séances dans une semaine.',           icon: 'flame',   unlocked_at: Date.now() - 86400_000 * 14 },
  { id: 'b3', name: 'Premier PR',        description: 'Tu as battu ton premier record.',       icon: 'sparkles',unlocked_at: Date.now() - 86400_000 * 10 },
  { id: 'b4', name: 'Sériel·le',         description: '10 séances ce mois-ci.',                icon: 'calendar' },
  { id: 'b5', name: 'Streak 30 jours',   description: 'Tu as tracké 30 jours consécutifs.',    icon: 'clock' },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      language: 'fr',
      user: null,
      onboarded: false,
      isOnline: true,
      theme: 'auto',
      stack: [{ name: 'splash', ts: Date.now() }],

      active_session: null,
      rest_timer_until: null,
      sessions: [],
      body_metrics: [],
      injuries: [],
      photos: [],
      nutrition: {},
      friends: seedFriends,
      badges: seedBadges,
      chat: [
        { id: uid(), from: 'coach', ts: Date.now() - 60_000,
          text: "Salut. Je suis ton coach. Je peux planifier tes séances, ajuster tes charges, ou répondre à tes questions. Demande-moi ce que tu veux." },
      ],
      sheet: null, sheet_payload: null, confirm: null,

      setLanguage: (l) => set({ language: l }),
      setTheme: (t) => {
        set({ theme: t });
        if (typeof document !== 'undefined') {
          if (t === 'auto') document.documentElement.removeAttribute('data-theme');
          else document.documentElement.setAttribute('data-theme', t);
        }
      },
      setOnline: (b) => set({ isOnline: b }),

      navigate: (name, params) =>
        set((s) => ({ stack: [...s.stack, { name, params, ts: Date.now() }] })),
      goBack: () =>
        set((s) => ({ stack: s.stack.length > 1 ? s.stack.slice(0, -1) : s.stack })),
      resetTo: (name, params) =>
        set({ stack: [{ name, params, ts: Date.now() }] }),
      current: () => {
        const st = get().stack;
        return st[st.length - 1];
      },

      signInGuest: () => {
        set({
          user: {
            id: uid(), first_name: 'Invité', avatar_initials: 'IN',
            unit: 'metric', language: get().language, premium: false, guest: true,
          },
        });
      },
      signInAs: (partial) => {
        set({
          user: {
            id: uid(), first_name: partial.first_name || 'Toi',
            avatar_initials: (partial.first_name?.slice(0, 2) || 'TO').toUpperCase(),
            unit: 'metric', language: get().language, premium: false, guest: false,
            ...partial,
          } as User,
        });
      },
      completeProfile: (patch) => {
        set((s) => ({
          user: s.user ? { ...s.user, ...patch } : s.user,
          onboarded: true,
        }));
      },
      signOut: () => set({ user: null, onboarded: false, stack: [{ name: 'auth', ts: Date.now() }] }),
      deleteAccount: () => set({
        user: null, onboarded: false, sessions: [], body_metrics: [], injuries: [],
        nutrition: {}, photos: [], chat: [],
        stack: [{ name: 'splash', ts: Date.now() }],
      }),

      startSession: (type, title) => {
        const titles: Record<string, string> = {
          push: 'Pousser', pull: 'Tirer', legs: 'Jambes',
          upper: 'Haut du corps', lower: 'Bas du corps',
          cardio: 'Cardio', mobility: 'Mobilité', custom: 'Séance',
        };
        const session: Session = {
          id: uid(), type, title: title || titles[type] || 'Séance',
          started_at: Date.now(), duration_s: 0,
          exercises: [], total_volume_kg: 0, pr_count: 0,
        };
        set({ active_session: session });
      },
      addExerciseToSession: (ex) => {
        set((s) => {
          if (!s.active_session) return {};
          const log: ExerciseLog = {
            id: uid(), exercise_id: ex.id, exercise_name: ex.name_fr,
            sets: [{
              id: uid(), type: 'normal', weight_kg: null, reps: null,
              rest_s: 120, done: false,
            }],
          };
          return { active_session: { ...s.active_session, exercises: [...s.active_session.exercises, log] } };
        });
      },
      removeExerciseFromSession: (logId) => {
        set((s) => {
          if (!s.active_session) return {};
          return { active_session: { ...s.active_session,
            exercises: s.active_session.exercises.filter((e) => e.id !== logId) } };
        });
      },
      addSet: (logId, setType = 'normal') => {
        set((s) => {
          if (!s.active_session) return {};
          return { active_session: { ...s.active_session, exercises: s.active_session.exercises.map((e) => {
            if (e.id !== logId) return e;
            const last = e.sets[e.sets.length - 1];
            return { ...e, sets: [...e.sets, {
              id: uid(), type: setType, weight_kg: last?.weight_kg ?? null, reps: last?.reps ?? null,
              rest_s: last?.rest_s ?? 120, done: false,
            }] };
          })}};
        });
      },
      updateSet: (logId, setId, patch) => {
        set((s) => {
          if (!s.active_session) return {};
          return { active_session: { ...s.active_session, exercises: s.active_session.exercises.map((e) => {
            if (e.id !== logId) return e;
            return { ...e, sets: e.sets.map((set_) => set_.id !== setId ? set_ : { ...set_, ...patch }) };
          })}};
        });
      },
      toggleSetDone: (logId, setId) => {
        const s = get();
        if (!s.active_session) return;
        let restNeeded = 0;
        const updated = s.active_session.exercises.map((e) => {
          if (e.id !== logId) return e;
          return { ...e, sets: e.sets.map((set_) => {
            if (set_.id !== setId) return set_;
            const nowDone = !set_.done;
            if (nowDone) restNeeded = set_.rest_s ?? 120;
            return { ...set_, done: nowDone, done_at: nowDone ? Date.now() : undefined };
          })};
        });
        set({ active_session: { ...s.active_session, exercises: updated } });
        if (restNeeded > 0) get().startRest(restNeeded);
      },
      startRest: (seconds) => set({ rest_timer_until: Date.now() + seconds * 1000 }),
      stopRest: () => set({ rest_timer_until: null }),

      finishSession: (notes) => {
        const s = get();
        if (!s.active_session) return null;
        const totalVolume = s.active_session.exercises.reduce(
          (acc, e) => acc + e.sets.reduce(
            (m, set_) => m + (set_.done ? ((set_.weight_kg || 0) * (set_.reps || 0)) : 0), 0,
          ), 0,
        );
        const completed: Session = {
          ...s.active_session,
          ended_at: Date.now(),
          duration_s: Math.floor((Date.now() - s.active_session.started_at) / 1000),
          total_volume_kg: Math.round(totalVolume),
          notes,
        };
        set({ active_session: null, rest_timer_until: null,
              sessions: [completed, ...s.sessions] });
        return completed;
      },
      abandonSession: () => set({ active_session: null, rest_timer_until: null }),

      logBodyMetric: (m) =>
        set((s) => ({ body_metrics: [{ id: uid(), date: Date.now(), unit: 'metric', ...m }, ...s.body_metrics] })),

      logInjury: (i) => set((s) => ({ injuries: [{
        id: uid(), zone: i.zone || '', pain_level: i.pain_level || 5,
        date: i.date || Date.now(), notes: i.notes, resolved: false,
      }, ...s.injuries] })),
      resolveInjury: (id) => set((s) => ({
        injuries: s.injuries.map((i) => i.id === id ? { ...i, resolved: true } : i),
      })),

      logMeal: (m) => {
        const date = today();
        set((s) => {
          const day = s.nutrition[date] || { date, meals: [], water_ml: 0, kcal_target: 2400 };
          const entry: MealEntry = { ...m, id: uid(), ts: Date.now() };
          return { nutrition: { ...s.nutrition, [date]: { ...day, meals: [...day.meals, entry] } } };
        });
      },
      logWater: (ml) => {
        const date = today();
        set((s) => {
          const day = s.nutrition[date] || { date, meals: [], water_ml: 0, kcal_target: 2400 };
          return { nutrition: { ...s.nutrition, [date]: { ...day, water_ml: day.water_ml + ml } } };
        });
      },

      sendChatMessage: (text) => {
        const userMsg: ChatMessage = { id: uid(), from: 'user', text, ts: Date.now() };
        set((s) => ({ chat: [...s.chat, userMsg] }));
        // Mock coach reply with tool action
        setTimeout(() => {
          const reply: ChatMessage = {
            id: uid(), from: 'coach', ts: Date.now(),
            text: "C'est noté. Je peux appliquer cette modification à ton planning.",
            tool_calls: [{ name: 'reschedule_session', args: { day: 'mercredi' }, status: 'pending' }],
          };
          set((s) => ({ chat: [...s.chat, reply] }));
        }, 800);
      },
      applyAiTool: (chat_id, tool_idx) => set((s) => ({
        chat: s.chat.map((m) => m.id !== chat_id ? m : {
          ...m, tool_calls: m.tool_calls?.map((tc, i) => i !== tool_idx ? tc : { ...tc, status: 'applied' }),
        }),
      })),

      openSheet: (s, payload) => set({ sheet: s, sheet_payload: payload }),
      closeSheet: () => set({ sheet: null, sheet_payload: null }),
      askConfirm: (intent) => set({ confirm: intent }),
      resolveConfirm: (ok) => {
        const c = get().confirm;
        set({ confirm: null });
        if (ok) c?.onConfirm?.();
      },

      setPremium: (b) => set((s) => ({ user: s.user ? { ...s.user, premium: b } : s.user })),
    }),
    {
      name: 'tracknfit_v2',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => { state && (state.hydrated = true); },
      partialize: (s) => ({
        language: s.language, theme: s.theme, user: s.user, onboarded: s.onboarded,
        sessions: s.sessions, body_metrics: s.body_metrics, injuries: s.injuries,
        nutrition: s.nutrition, photos: s.photos,
      }),
    },
  ),
);
