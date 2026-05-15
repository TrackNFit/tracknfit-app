// src/core/i18n.ts — Tiny i18n helper. FR par défaut. Supporte {{var}} interpolation.

import dict from './i18n-master.json';

export type Locale = 'fr' | 'en';

let _locale: Locale = 'fr';
const listeners = new Set<(l: Locale) => void>();

export function setLocale(l: Locale) {
  _locale = l;
  listeners.forEach((fn) => fn(l));
}
export function getLocale(): Locale { return _locale; }
export function onLocaleChange(fn: (l: Locale) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

type Dict = Record<string, unknown>;

function pick(obj: Dict, path: string[]): unknown {
  let cur: unknown = obj;
  for (const p of path) {
    if (cur && typeof cur === 'object' && p in (cur as Dict)) {
      cur = (cur as Dict)[p];
    } else { return undefined; }
  }
  return cur;
}

function interpolate(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{\{(\w+)\}\}/g, (_, k) => String(vars[k] ?? ''));
}

/**
 * t('home.morning', { name: 'Alex' })
 * Falls back to EN, then to the raw key.
 */
export function t(key: string, vars: Record<string, string | number> = {}): string {
  const path = key.split('.');
  const localized = pick((dict as Dict)[_locale] as Dict, path);
  if (typeof localized === 'string') return interpolate(localized, vars);
  const en = pick((dict as Dict).en as Dict, path);
  if (typeof en === 'string') return interpolate(en, vars);
  return key;
}
