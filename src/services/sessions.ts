import { supabase } from '../lib/supabase';
import { useStore } from '../stores/useStore';
import type { Session, ExerciseLog, WorkoutSet } from '../core/types';

// Syncs a completed session to Supabase.
export async function persistSession(session: Session, userId: string) {
  const { data: sess, error } = await supabase
    .from('sessions')
    .insert({
      id: session.id,
      user_id: userId,
      type: session.type,
      title: session.title,
      started_at: new Date(session.started_at).toISOString(),
      ended_at: session.ended_at ? new Date(session.ended_at).toISOString() : null,
      duration_s: session.duration_s,
      total_volume_kg: session.total_volume_kg,
      pr_count: session.pr_count,
      notes: session.notes ?? null,
      template_id: session.template_id ?? null,
      posing_photo: session.posing_photo ?? null,
    })
    .select('id')
    .single();

  if (error) { console.error('Session persist error', error); return; }

  for (let i = 0; i < session.exercises.length; i++) {
    const log: ExerciseLog = session.exercises[i];
    const { data: exLog } = await supabase
      .from('exercise_logs')
      .insert({
        id: log.id,
        session_id: sess.id,
        exercise_id: log.exercise_id,
        exercise_name: log.exercise_name,
        superset_group: log.superset_group ?? null,
        notes: log.notes ?? null,
        order_idx: i,
      })
      .select('id')
      .single();

    if (!exLog) continue;

    const setsPayload = log.sets.map((s: WorkoutSet, j: number) => ({
      id: s.id,
      exercise_log_id: exLog.id,
      type: s.type,
      weight_kg: s.weight_kg,
      reps: s.reps,
      rpe: s.rpe ?? null,
      tempo: s.tempo ?? null,
      rest_s: s.rest_s ?? null,
      duration_s: s.duration_s ?? null,
      side: s.side ?? null,
      machine_setting: s.machine_setting ?? null,
      assistance_kg: s.assistance_kg ?? null,
      bands: s.bands ?? null,
      notes: s.notes ?? null,
      done: s.done,
      is_pr: s.is_pr ?? false,
      done_at: s.done_at ? new Date(s.done_at).toISOString() : null,
      order_idx: j,
    }));
    await supabase.from('workout_sets').insert(setsPayload);
  }
}

// Loads session history from Supabase (20 most recent).
export async function loadSessions(userId: string): Promise<Session[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select(`
      *,
      exercise_logs (
        *,
        workout_sets (*)
      )
    `)
    .eq('user_id', userId)
    .order('started_at', { ascending: false })
    .limit(20);

  if (error || !data) return [];

  return data.map((row: any): Session => ({
    id: row.id,
    type: row.type,
    title: row.title,
    started_at: new Date(row.started_at).getTime(),
    ended_at: row.ended_at ? new Date(row.ended_at).getTime() : undefined,
    duration_s: row.duration_s,
    total_volume_kg: Number(row.total_volume_kg),
    pr_count: row.pr_count,
    notes: row.notes ?? undefined,
    template_id: row.template_id ?? undefined,
    posing_photo: row.posing_photo ?? undefined,
    exercises: (row.exercise_logs || [])
      .sort((a: any, b: any) => a.order_idx - b.order_idx)
      .map((el: any): ExerciseLog => ({
        id: el.id,
        exercise_id: el.exercise_id,
        exercise_name: el.exercise_name,
        superset_group: el.superset_group ?? undefined,
        notes: el.notes ?? undefined,
        sets: (el.workout_sets || [])
          .sort((a: any, b: any) => a.order_idx - b.order_idx)
          .map((s: any): WorkoutSet => ({
            id: s.id,
            type: s.type,
            weight_kg: s.weight_kg,
            reps: s.reps,
            rpe: s.rpe ?? undefined,
            tempo: s.tempo ?? undefined,
            rest_s: s.rest_s ?? undefined,
            duration_s: s.duration_s ?? undefined,
            side: s.side ?? undefined,
            machine_setting: s.machine_setting ?? undefined,
            assistance_kg: s.assistance_kg ?? undefined,
            bands: s.bands ?? undefined,
            notes: s.notes ?? undefined,
            done: s.done,
            is_pr: s.is_pr ?? undefined,
            done_at: s.done_at ? new Date(s.done_at).getTime() : undefined,
          })),
      })),
  }));
}

// Deletes a session.
export async function deleteSession(sessionId: string) {
  await supabase.from('sessions').delete().eq('id', sessionId);
  useStore.setState((s) => ({ sessions: s.sessions.filter((x) => x.id !== sessionId) }));
}
