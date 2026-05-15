import { supabase } from '../lib/supabase';
import type { User } from '../core/types';

export async function updateProfile(userId: string, patch: Partial<User>) {
  const { error } = await supabase
    .from('profiles')
    .update({
      first_name: patch.first_name,
      avatar_initials: patch.avatar_initials,
      gender: patch.gender ?? null,
      birthday: patch.birthday ?? null,
      height_cm: patch.height_cm ?? null,
      weight_kg: patch.weight_kg ?? null,
      goal: patch.goal ?? null,
      level: patch.level ?? null,
      weekly_frequency: patch.weekly_frequency ?? null,
      equipment: patch.equipment ?? null,
      injuries: patch.injuries ?? null,
      unit: patch.unit,
      language: patch.language,
    })
    .eq('id', userId);

  if (error) throw error;
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}
