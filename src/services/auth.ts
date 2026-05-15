import { supabase } from '../lib/supabase';
import { useStore } from '../stores/useStore';
import type { User } from '../core/types';

// ---------- Email OTP ----------
export async function sendOtp(email: string) {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true },
  });
  if (error) throw error;
}

export async function verifyOtp(email: string, token: string) {
  const { data, error } = await supabase.auth.verifyOtp({
    email, token, type: 'email',
  });
  if (error) throw error;
  if (data.user) await syncUser(data.user.id, data.user.email);
}

// ---------- OAuth (Google / Apple) ----------
export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${location.origin}/auth/callback`, queryParams: { prompt: 'select_account' } },
  });
  if (error) throw error;
}

export async function signInWithApple() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'apple',
    options: { redirectTo: `${location.origin}/auth/callback` },
  });
  if (error) throw error;
}

// ---------- Session sync ----------
export async function syncUser(authId: string, email?: string | null) {
  const store = useStore.getState();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authId)
    .single();

  if (profile) {
    const user: User = {
      id: profile.id,
      first_name: profile.first_name || 'Toi',
      email: email || profile.email,
      avatar_initials: profile.avatar_initials || (profile.first_name?.slice(0, 2) || 'TO').toUpperCase(),
      gender: profile.gender,
      birthday: profile.birthday,
      height_cm: profile.height_cm,
      weight_kg: profile.weight_kg,
      goal: profile.goal,
      level: profile.level,
      weekly_frequency: profile.weekly_frequency,
      equipment: profile.equipment || [],
      injuries: profile.injuries || [],
      unit: profile.unit || 'metric',
      language: profile.language || 'fr',
      premium: profile.premium || false,
      guest: false,
    };
    store.signInAs(user);

    const hasProfile = !!profile.first_name && !!profile.goal;
    if (hasProfile) {
      store.resetTo('home');
    } else {
      store.resetTo('profile_builder');
    }
  } else {
    // New user — insert empty profile
    await supabase.from('profiles').insert({
      id: authId,
      email: email || '',
      first_name: '',
      avatar_initials: 'NV',
      unit: 'metric',
      language: 'fr',
      premium: false,
    });
    store.signInAs({ id: authId, email: email || undefined });
    store.resetTo('profile_builder');
  }
}

export async function signOut() {
  await supabase.auth.signOut();
  useStore.getState().signOut();
}

export async function deleteAccount() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return;
  // Suppression côté DB (cascade via RLS)
  await supabase.from('profiles').delete().eq('id', session.user.id);
  await supabase.auth.signOut();
  useStore.getState().deleteAccount();
}

// ---------- Listener de session ----------
export function initAuthListener() {
  const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
    if (event === 'SIGNED_IN' && session) {
      await syncUser(session.user.id, session.user.email);
    }
    if (event === 'SIGNED_OUT') {
      useStore.getState().signOut();
    }
    if (event === 'TOKEN_REFRESHED') {
      // nothing — session auto-refreshed
    }
  });
  return () => subscription.unsubscribe();
}
