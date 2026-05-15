import { supabase } from '../lib/supabase';
import type { MealEntry, NutritionDay } from '../core/types';

export async function persistMeal(m: MealEntry, date: string, userId: string) {
  await supabase.from('meals').insert({
    id: m.id, user_id: userId, date,
    meal: m.meal, label: m.label, kcal: m.kcal,
    proteins_g: m.proteins_g ?? null,
    carbs_g: m.carbs_g ?? null,
    fats_g: m.fats_g ?? null,
    ts: new Date(m.ts).toISOString(),
  });
}

export async function loadNutritionToday(userId: string): Promise<NutritionDay | null> {
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .eq('date', today)
    .order('ts', { ascending: true });

  if (error || !data) return null;

  return {
    date: today,
    water_ml: 0, // Stocké séparément
    kcal_target: 2400,
    meals: data.map((row: any): MealEntry => ({
      id: row.id, meal: row.meal, label: row.label, kcal: row.kcal,
      proteins_g: row.proteins_g ?? undefined,
      carbs_g: row.carbs_g ?? undefined,
      fats_g: row.fats_g ?? undefined,
      ts: new Date(row.ts).getTime(),
    })),
  };
}
