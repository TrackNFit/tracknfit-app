import { supabase } from '../lib/supabase';
import { useStore } from '../stores/useStore';
import type { BodyMetric, Injury } from '../core/types';

export async function persistBodyMetric(m: BodyMetric, userId: string) {
  const { error } = await supabase.from('body_metrics').insert({
    id: m.id,
    user_id: userId,
    date: new Date(m.date).toISOString(),
    unit: m.unit,
    weight_kg: m.weight_kg ?? null,
    body_fat_pct: m.body_fat_pct ?? null,
    bmi: m.bmi ?? null,
    neck_cm: m.neck_cm ?? null,
    shoulders_cm: m.shoulders_cm ?? null,
    chest_cm: m.chest_cm ?? null,
    waist_cm: m.waist_cm ?? null,
    hips_cm: m.hips_cm ?? null,
    biceps_l_cm: m.biceps_l_cm ?? null,
    biceps_r_cm: m.biceps_r_cm ?? null,
    forearm_l_cm: m.forearm_l_cm ?? null,
    forearm_r_cm: m.forearm_r_cm ?? null,
    thigh_l_cm: m.thigh_l_cm ?? null,
    thigh_r_cm: m.thigh_r_cm ?? null,
    calf_l_cm: m.calf_l_cm ?? null,
    calf_r_cm: m.calf_r_cm ?? null,
  });
  if (error) console.error('bodyMetric persist', error);
}

export async function loadBodyMetrics(userId: string): Promise<BodyMetric[]> {
  const since = new Date(Date.now() - 365 * 86400_000).toISOString();
  const { data, error } = await supabase
    .from('body_metrics')
    .select('*')
    .eq('user_id', userId)
    .gte('date', since)
    .order('date', { ascending: false });

  if (error || !data) return [];
  return data.map((row: any): BodyMetric => ({
    id: row.id, date: new Date(row.date).getTime(), unit: row.unit,
    weight_kg: row.weight_kg ?? undefined, body_fat_pct: row.body_fat_pct ?? undefined,
    bmi: row.bmi ?? undefined, neck_cm: row.neck_cm ?? undefined,
    shoulders_cm: row.shoulders_cm ?? undefined, chest_cm: row.chest_cm ?? undefined,
    waist_cm: row.waist_cm ?? undefined, hips_cm: row.hips_cm ?? undefined,
    biceps_l_cm: row.biceps_l_cm ?? undefined, biceps_r_cm: row.biceps_r_cm ?? undefined,
    forearm_l_cm: row.forearm_l_cm ?? undefined, forearm_r_cm: row.forearm_r_cm ?? undefined,
    thigh_l_cm: row.thigh_l_cm ?? undefined, thigh_r_cm: row.thigh_r_cm ?? undefined,
    calf_l_cm: row.calf_l_cm ?? undefined, calf_r_cm: row.calf_r_cm ?? undefined,
  }));
}

export async function persistInjury(inj: Injury, userId: string) {
  await supabase.from('injuries').insert({
    id: inj.id, user_id: userId,
    zone: inj.zone, pain_level: inj.pain_level,
    date: new Date(inj.date).toISOString(),
    notes: inj.notes ?? null, resolved: inj.resolved ?? false,
  });
}

export async function resolveInjuryRemote(injuryId: string) {
  await supabase.from('injuries').update({ resolved: true }).eq('id', injuryId);
}
