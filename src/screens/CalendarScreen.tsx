// src/screens/CalendarScreen.tsx — Month view + this week list. Tap a day to see photos.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Card, Eyebrow, Badge, ScreenHeader, IconButton, EmptyState } from '../components/ui/tnf';
import { IconChevron, IconCalendar } from '../components/ui/icons';
import { t } from '../core/i18n';

const sessionColors: Record<string, string> = {
  push: 'var(--tnf-sess-push)', pull: 'var(--tnf-sess-pull)', legs: 'var(--tnf-sess-legs)',
  upper: 'var(--tnf-sess-upper)', lower: 'var(--tnf-sess-lower)',
  cardio: 'var(--tnf-sess-cardio)', mobility: 'var(--tnf-sess-mobility)', custom: 'var(--tnf-fg-3)',
};

export const CalendarScreen: React.FC = () => {
  const sessions = useStore((s) => s.sessions);
  const photos = useStore((s) => s.photos);
  const navigate = useStore((s) => s.navigate);
  const today = new Date();
  const [view, setView] = React.useState({ year: today.getFullYear(), month: today.getMonth() });

  const monthLabel = today.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }).toUpperCase();
  const firstOfMonth = new Date(view.year, view.month, 1);
  const offset = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();

  // Map sessions to date number
  const sessionsByDay = new Map<number, typeof sessions[0]>();
  sessions.forEach(s => {
    const d = new Date(s.started_at);
    if (d.getMonth() === view.month && d.getFullYear() === view.year) sessionsByDay.set(d.getDate(), s);
  });
  const photosByDay = new Map<number, number>();
  photos.forEach(p => {
    const d = new Date(p.date);
    if (d.getMonth() === view.month && d.getFullYear() === view.year) {
      photosByDay.set(d.getDate(), (photosByDay.get(d.getDate()) || 0) + 1);
    }
  });

  const goPrev = () => setView(v => v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 });
  const goNext = () => setView(v => v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 });

  return (
    <div style={{
      position: 'absolute', inset: 0, overflowY: 'auto',
      paddingBottom: 'calc(var(--tnf-tabbar-h) + var(--tnf-tabbar-bottom) + 24px)',
    }}>
      <ScreenHeader
        eyebrow={monthLabel}
        title={t('calendar.title')}
        trailing={
          <div style={{ display: 'flex', gap: 6 }}>
            <IconButton aria="Mois précédent" onClick={goPrev} size={36}><IconChevron size={16} style={{ transform: 'rotate(180deg)' }}/></IconButton>
            <IconButton aria="Mois suivant" onClick={goNext} size={36}><IconChevron size={16}/></IconButton>
          </div>
        }
      />

      <div style={{ padding: '0 20px' }}>
        <Card style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 8 }}>
            {['L','M','M','J','V','S','D'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--tnf-fg-4)' }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {Array.from({ length: offset }).map((_, i) => <div key={'e'+i}/>)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
              const isToday = d === today.getDate() && view.month === today.getMonth() && view.year === today.getFullYear();
              const sess = sessionsByDay.get(d);
              const hasPhoto = photosByDay.has(d);
              return (
                <button key={d} className="tnf-press" onClick={() => navigate('photos', { date: d })} style={{
                  aspectRatio: '1', borderRadius: 10, border: 0,
                  background: isToday ? 'var(--tnf-fg-1)' : 'transparent',
                  color: isToday ? 'var(--tnf-bg)' : 'var(--tnf-fg-2)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--tnf-font-mono)', fontSize: 13, fontWeight: 600, position: 'relative',
                }}>
                  {d}
                  {sess && <div style={{ width: 4, height: 4, borderRadius: '50%', background: isToday ? 'var(--tnf-bg)' : sessionColors[sess.type] || 'var(--tnf-fg-3)', marginTop: 2 }}/>}
                  {hasPhoto && <div style={{ position: 'absolute', bottom: 4, right: 4, width: 5, height: 5, borderRadius: '50%', background: isToday ? 'var(--tnf-bg)' : 'var(--tnf-info)' }}/>}
                </button>
              );
            })}
          </div>
        </Card>

        <div style={{ marginTop: 22 }}>
          <Eyebrow style={{ marginBottom: 12 }}>{t('calendar.this_week')} · {Math.min(sessions.length, 5)} {t('common.sessions').toLowerCase()}</Eyebrow>
          {sessions.length === 0 ? (
            <Card style={{ padding: 0 }}>
              <EmptyState
                icon={<IconCalendar size={26}/>}
                title={t('calendar.empty')}
                message="Tu n'as encore aucune séance ce mois-ci."
              />
            </Card>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sessions.slice(0, 6).map(s => {
                const d = new Date(s.started_at);
                return (
                  <button key={s.id} className="tnf-press" onClick={() => navigate('session_summary', { id: s.id })} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 16px', background: 'var(--tnf-surface-1)', borderRadius: 14,
                    boxShadow: 'var(--tnf-shadow-sm)', border: 0, textAlign: 'left',
                  }}>
                    <div style={{ width: 44, textAlign: 'center' }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--tnf-fg-4)', letterSpacing: '0.06em' }}>{['DIM','LUN','MAR','MER','JEU','VEN','SAM'][d.getDay()]}</div>
                      <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 22, fontWeight: 700, color: 'var(--tnf-fg-1)' }}>{d.getDate()}</div>
                    </div>
                    <div style={{ width: 3, height: 32, borderRadius: 2, background: sessionColors[s.type] }}/>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {s.title}
                        {s.pr_count > 0 && <Badge tone="pr">+{s.pr_count} PR</Badge>}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>
                        {Math.round(s.duration_s / 60)} min · {s.total_volume_kg} kg
                      </div>
                    </div>
                    <IconChevron size={16} style={{ color: 'var(--tnf-fg-5)' }}/>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
