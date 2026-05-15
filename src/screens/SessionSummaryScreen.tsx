// src/screens/SessionSummaryScreen.tsx — End-of-session recap: stats, muscle map,
// AI analysis, posing, share, save template.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Card, Eyebrow, Button, ButtonTonal, ButtonGhost, IconButton } from '../components/ui/tnf';
import { IconChevron, IconCamera, IconShare, IconSparkles, IconCheck, IconFlame } from '../components/ui/icons';
import { MuscleMap, MuscleMapLegend } from '../components/ui/MuscleMap';
import { t } from '../core/i18n';
import type { Muscle } from '../core/types';

export const SessionSummaryScreen: React.FC<{ params?: Record<string, unknown> }> = ({ params }) => {
  const sessions = useStore((s) => s.sessions);
  const goBack = useStore((s) => s.goBack);
  const resetTo = useStore((s) => s.resetTo);
  const openSheet = useStore((s) => s.openSheet);

  const id = params?.id as string | undefined;
  const session = id ? sessions.find(x => x.id === id) : sessions[0];

  if (!session) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24 }}>
        <Button onClick={() => resetTo('home')}>Retour à l'accueil</Button>
      </div>
    );
  }

  const min = Math.round(session.duration_s / 60);
  const sec = session.duration_s % 60;
  const muscleActivation = computeActivation(session);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 40 }}>
      <div style={{
        padding: 'calc(var(--tnf-safe-top) + 14px) 20px 14px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <ButtonGhost size="sm" onClick={goBack} leading={<IconChevron size={18} style={{ transform: 'rotate(180deg)' }}/>}>Retour</ButtonGhost>
        <IconButton aria="Partager" onClick={() => {}}><IconShare size={18}/></IconButton>
      </div>

      <div style={{ padding: '0 20px' }}>
        <Eyebrow>SÉANCE TERMINÉE · {new Date(session.ended_at || Date.now()).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</Eyebrow>
        <h1 style={{ marginTop: 6, fontSize: 32, letterSpacing: '-0.028em', lineHeight: 1.06 }}>{t('summary.title')}</h1>

        {session.pr_count > 0 && (
          <Card style={{
            marginTop: 16, padding: 22,
            background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <IconFlame size={18}/>
              <Eyebrow dark>NOUVEAU RECORD</Eyebrow>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10 }}>
              <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 44, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>
                100.0
              </div>
              <div style={{ fontSize: 16, opacity: 0.85 }}>kg × 5</div>
            </div>
            <div style={{ marginTop: 6, fontSize: 14, opacity: 0.85 }}>Développé couché · +7.5 kg</div>
            <div aria-hidden style={{ position: 'absolute', right: -30, top: -30, width: 140, height: 140, borderRadius: '50%', background: 'var(--tnf-overlay-light-10)' }}/>
          </Card>
        )}

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 16 }}>
          <Card style={{ padding: 14 }}>
            <Eyebrow>{t('summary.duration')}</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 19, fontWeight: 600, marginTop: 4 }}>{min}<span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>min</span>{sec > 0 && <> {sec}<span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>s</span></>}</div>
          </Card>
          <Card style={{ padding: 14 }}>
            <Eyebrow>{t('summary.total_volume')}</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 19, fontWeight: 600, marginTop: 4 }}>{session.total_volume_kg}<span style={{ fontSize: 11, color: 'var(--tnf-fg-4)', marginLeft: 2 }}>kg</span></div>
          </Card>
          <Card style={{ padding: 14 }}>
            <Eyebrow>SÉRIES</Eyebrow>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 19, fontWeight: 600, marginTop: 4 }}>{session.exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0)}</div>
          </Card>
        </div>

        {/* Muscle map */}
        <Card style={{ marginTop: 14, padding: 16 }}>
          <Eyebrow style={{ marginBottom: 10 }}>{t('summary.muscle_map')}</Eyebrow>
          <div style={{ display: 'grid', placeItems: 'center' }}>
            <MuscleMap activation={muscleActivation} view="both" height={220}/>
          </div>
          <MuscleMapLegend/>
        </Card>

        {/* AI analysis */}
        <Card onClick={() => openSheet('ai_coach')} style={{
          marginTop: 14, padding: 18,
          background: 'var(--tnf-gradient-soft)',
          boxShadow: 'var(--tnf-ring-accent)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
              display: 'grid', placeItems: 'center',
            }}><IconSparkles size={20}/></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{t('summary.ai_analysis')}</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>Bon volume sur tes pectoraux. Repos un peu courts sur ton dernier exercice.</div>
            </div>
            <IconChevron size={16} style={{ color: 'var(--tnf-fg-4)' }}/>
          </div>
        </Card>

        {/* Notes */}
        <Card style={{ marginTop: 14 }}>
          <Eyebrow style={{ marginBottom: 8 }}>{t('summary.add_note')}</Eyebrow>
          <textarea defaultValue={session.notes || ''} placeholder="Comment t'es-tu senti ? Énergie, douleurs, ressentis…" style={{
            width: '100%', minHeight: 88,
            background: 'var(--tnf-surface-2)', border: 0, outline: 'none', borderRadius: 12,
            padding: 12, fontFamily: 'var(--tnf-font-sans)', fontSize: 14, color: 'var(--tnf-fg-1)',
            resize: 'none',
          }}/>
        </Card>

        {/* Actions */}
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button full size="lg" leading={<IconCheck size={18} stroke={2.5}/>} onClick={() => resetTo('home')}>Terminé</Button>
          <ButtonTonal full leading={<IconCamera size={18}/>} onClick={() => openSheet('permission', { kind: 'camera' })}>
            {t('summary.log_posing')}
          </ButtonTonal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <ButtonGhost>{t('summary.save_template')}</ButtonGhost>
            <ButtonGhost leading={<IconShare size={16}/>}>{t('summary.share_session')}</ButtonGhost>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---- Activation derivation: per muscle, normalize by total set count.
function computeActivation(session: { exercises: { exercise_name: string; sets: { done: boolean }[] }[] }): Partial<Record<Muscle, number>> {
  // Real implementation matches against exercise.primary/secondary_muscles.
  // Simplified mapping by name for the prototype.
  const totals: Record<string, number> = {};
  let max = 1;
  session.exercises.forEach(e => {
    const v = e.sets.filter(s => s.done).length;
    if (e.exercise_name.match(/bench|développé/i))       totals.pectoraux = (totals.pectoraux || 0) + v;
    if (e.exercise_name.match(/incliné|incline/i))       totals.epaules   = (totals.epaules   || 0) + v;
    if (e.exercise_name.match(/militaire|overhead|ohp/i)) totals.epaules  = (totals.epaules   || 0) + v;
    if (e.exercise_name.match(/curl/i))                  totals.biceps    = (totals.biceps    || 0) + v;
    if (e.exercise_name.match(/triceps|pushdown|dip/i))  totals.triceps   = (totals.triceps   || 0) + v;
    if (e.exercise_name.match(/squat/i))                 totals.quadriceps= (totals.quadriceps|| 0) + v;
    if (e.exercise_name.match(/deadlift|soulevé/i))      totals.dos       = (totals.dos       || 0) + v;
    if (e.exercise_name.match(/row|rowing|tractions|pull-up/i)) totals.lats = (totals.lats     || 0) + v;
    if (e.exercise_name.match(/leg curl|hamstring/i))    totals.ischios   = (totals.ischios   || 0) + v;
    if (e.exercise_name.match(/hip thrust|fessiers/i))   totals.fessiers  = (totals.fessiers  || 0) + v;
    if (e.exercise_name.match(/mollets|calf/i))          totals.mollets   = (totals.mollets   || 0) + v;
  });
  for (const k of Object.keys(totals)) max = Math.max(max, totals[k]);
  const out: Partial<Record<Muscle, number>> = {};
  for (const k of Object.keys(totals)) (out as Record<string, number>)[k] = totals[k] / max;
  return out;
}
