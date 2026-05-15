// src/core/types.ts — Modèles de données partagés (FR).

export type ID = string;
export type Locale = 'fr' | 'en';

export type Gender = 'M' | 'F' | 'X';
export type Unit = 'metric' | 'imperial';
export type Level = 'debutant' | 'intermediaire' | 'avance';
export type Goal = 'force' | 'hypertrophie' | 'perte_de_gras' | 'endurance' | 'sante_generale';
export type Equipment = 'salle_complete' | 'home_gym' | 'bandes' | 'poids_du_corps';

export type SessionType = 'push' | 'pull' | 'legs' | 'upper' | 'lower' | 'cardio' | 'mobility' | 'custom';

export type Muscle =
  | 'pectoraux' | 'dos' | 'lats' | 'trapezes' | 'epaules' | 'biceps' | 'triceps' | 'avant_bras'
  | 'abdos' | 'obliques' | 'lombaires'
  | 'quadriceps' | 'ischios' | 'fessiers' | 'mollets' | 'adducteurs';

export type SetType =
  | 'warmup' | 'normal' | 'dropset' | 'superset' | 'giantset' | 'triset'
  | 'amrap' | 'failure' | 'tempo' | 'paused' | 'unilateral' | 'timed' | 'circuit';

export interface Exercise {
  id: ID;
  name_fr: string;
  name_en?: string;
  primary_muscles: Muscle[];
  secondary_muscles: Muscle[];
  equipment: 'barre' | 'haltere' | 'machine' | 'cable' | 'poids_du_corps' | 'bande';
  bodyweight: boolean;
  unilateral_capable: boolean;
  gif_url?: string;
  video_url?: string;
  tags: string[];
  favorite?: boolean;
  avoid?: boolean;
}

export interface WorkoutSet {
  id: ID;
  type: SetType;
  weight_kg: number | null;
  reps: number | null;
  rpe?: number;           // 1–10
  tempo?: string;         // ex: "3-1-1-0"
  rest_s?: number;
  duration_s?: number;    // timed
  side?: 'L' | 'R' | 'both';
  machine_setting?: string;
  assistance_kg?: number;
  bands?: string;
  notes?: string;
  done: boolean;
  is_pr?: boolean;
  done_at?: number;
}

export interface ExerciseLog {
  id: ID;
  exercise_id: ID;
  exercise_name: string;
  superset_group?: number;
  sets: WorkoutSet[];
  notes?: string;
}

export interface Session {
  id: ID;
  type: SessionType;
  title: string;
  started_at: number;
  ended_at?: number;
  duration_s: number;
  exercises: ExerciseLog[];
  total_volume_kg: number;
  pr_count: number;
  notes?: string;
  posing_photo?: string;
  template_id?: ID;
}

export interface BodyMetric {
  id: ID;
  date: number;
  unit: Unit;
  weight_kg?: number;
  body_fat_pct?: number;
  bmi?: number;
  neck_cm?: number;
  shoulders_cm?: number;
  chest_cm?: number;
  waist_cm?: number;
  hips_cm?: number;
  biceps_l_cm?: number;
  biceps_r_cm?: number;
  forearm_l_cm?: number;
  forearm_r_cm?: number;
  thigh_l_cm?: number;
  thigh_r_cm?: number;
  calf_l_cm?: number;
  calf_r_cm?: number;
}

export interface Injury {
  id: ID;
  zone: string;          // ex: 'genou droit'
  pain_level: number;    // 1–10
  date: number;
  notes?: string;
  resolved?: boolean;
}

export interface MealEntry {
  id: ID;
  meal: 'petit_dej' | 'dejeuner' | 'diner' | 'en_cas';
  label: string;
  kcal: number;
  proteins_g?: number;
  carbs_g?: number;
  fats_g?: number;
  ts: number;
}

export interface NutritionDay {
  date: string;          // YYYY-MM-DD
  meals: MealEntry[];
  water_ml: number;
  kcal_target: number;
  proteins_target_g?: number;
}

export interface Friend {
  id: ID;
  name: string;
  avatar_initials: string;
  weekly_volume_kg: number;
  weekly_sessions: number;
  streak_days: number;
}

export interface Badge {
  id: ID;
  name: string;
  description: string;
  icon: string;
  unlocked_at?: number;
}

export interface User {
  id: ID;
  first_name: string;
  email?: string;
  avatar_initials: string;
  gender?: Gender;
  birthday?: string;
  height_cm?: number;
  weight_kg?: number;
  goal?: Goal;
  level?: Level;
  weekly_frequency?: number;
  equipment?: Equipment[];
  injuries?: string[];
  unit: Unit;
  language: 'fr' | 'en';
  premium: boolean;
  guest: boolean;
}

export type PaywallPlan = 'monthly' | 'annual' | 'lifetime';

export interface ChatMessage {
  id: ID;
  from: 'user' | 'coach';
  text: string;
  ts: number;
  tool_calls?: AiToolCall[];
}

export type AiToolName =
  | 'create_session' | 'create_template' | 'delete_session'
  | 'log_weight' | 'add_cardio' | 'add_calorie'
  | 'reschedule_session' | 'update_notes'
  | 'save_injury' | 'clear_injury' | 'create_periodization';

export interface AiToolCall {
  name: AiToolName;
  args: Record<string, unknown>;
  status: 'pending' | 'applied' | 'rejected';
}
