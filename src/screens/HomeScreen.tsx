// src/screens/HomeScreen.tsx — Dashboard.

import React from 'react';
import { useStore } from '../stores/useStore';
import { Card, Eyebrow, StatBlock, Badge, Button, IconButton, EmptyState } from '../components/ui/tnf';
import { Sparkbars } from '../components/ui/Sparkline';
import { IconBell, IconChevron, IconSparkles, IconFlame, IconPlus } from '../components/ui/icons';
import { t } from '../core/i18n';

export const HomeScreen: React.FC = () => {
  const user = useStore((s) => s.user);
  const sessions = useStore((s) => s.sessions);
  const navigate = useStore((s) => s.navigate);
  const openSheet = useStore((s) => s.openSheet);

  const greeting = greetingFor(user?.first_name || 'Toi');
  const last = sessions[0];

  return (
    <div style={{
      position: 'absolute', inset: 0, overflowY: 'auto',
      paddingBottom: 'calc(var(--tnf-tabbar-h) + var(--tnf-tabbar-bottom) + 24px)',
    }}>
      {/* Header */}
      <div style={{
        padding: 'var(--tnf-header-top) 20px 16px',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <Eyebrow style={{ marginBottom: 4 }}>{formatToday()}</Eyebrow>
          <h1 style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{greeting}</h1>
        </div>
        <IconButton aria="Notifications" onClick={() => navigate('settings')} style={{ position: 'relative' }}>
          <IconBell size={20}/>
          <span style={{
            position: 'absolute', top: 8, right: 9, width: 8, height: 8,
            borderRadius: '50%', background: 'var(--tnf-brand-red)',
            boxShadow: '0 0 0 2px var(--tnf-surface-2)',
          }}/>
        </IconButton>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Hero last session OR empty state */}
        {last ? (
          <Card dark style={{ padding: 22 }} onClick={() => navigate('calendar')}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Eyebrow dark>{t('home.last_session')} · HIER</Eyebrow>
              {last.pr_count > 0 && <Badge tone="pr">+{last.pr_count} PR</Badge>}
            </div>
            <h2 style={{ marginTop: 10, color: 'var(--tnf-fg-on-dark)' }}>{last.title} · {Math.round(last.duration_s / 60)} min</h2>
            <div style={{
              display: 'flex', gap: 18, marginTop: 14,
              fontFamily: 'var(--tnf-font-mono)', fontSize: 13,
              color: 'var(--tnf-fg-on-dark-soft)',
            }}>
              <div><span style={{ color: 'var(--tnf-fg-on-dark)', fontWeight: 600 }}>{last.total_volume_kg}</span> kg</div>
              <div><span style={{ color: 'var(--tnf-fg-on-dark)', fontWeight: 600 }}>{last.exercises.reduce((n, e) => n + e.sets.length, 0)}</span> séries</div>
              <div><span style={{ color: 'var(--tnf-fg-on-dark)', fontWeight: 600 }}>{last.exercises.length}</span> exos</div>
            </div>
          </Card>
        ) : (
          <Card style={{ padding: 22 }}>
            <Eyebrow style={{ marginBottom: 8 }}>{t('home.no_session_today')}</Eyebrow>
            <h3>{t('home.empty_cta')}</h3>
          </Card>
        )}

        {/* Today's session CTA */}
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div style={{ minWidth: 0 }}>
              <Eyebrow>{t('home.today_session')} · TIRER</Eyebrow>
              <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>5 exercices · 45 min</div>
              <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Soulevé de terre · Tractions · Rowing · Curl · Face pull
              </div>
            </div>
            <Button size="md" trailing={<IconChevron size={16} stroke={2.5}/>} onClick={() => navigate('session_type')}>
              {t('home.start')}
            </Button>
          </div>
        </Card>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Card style={{ padding: 18 }}>
            <StatBlock eyebrow={t('home.volume_7d')} value="28 412" unit="kg" delta="↑ 14 %"/>
            <div style={{ marginTop: 10 }}><Sparkbars values={[40, 65, 55, 85, 30, 70, 50]} highlight={3}/></div>
          </Card>
          <Card style={{ padding: 18 }}>
            <StatBlock eyebrow={t('home.sessions_week')} value="4" unit="/ 5" delta="dans le rythme" deltaTone="info"/>
            <div style={{ marginTop: 10, display: 'flex', gap: 4 }}>
              {[1,1,1,1,0].map((on, i) => (
                <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: on ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-3)' }}/>
              ))}
            </div>
          </Card>
          <Card style={{ padding: 18 }}>
            <StatBlock eyebrow={t('home.weight')} value="82.4" unit="kg" delta="↓ 0.6 kg" deltaTone="success"/>
            <div style={{ marginTop: 10 }}><Sparkbars values={[85,84,82,83,82,81,82]} highlight={6} color="var(--tnf-success)"/></div>
          </Card>
          <Card style={{ padding: 18 }}>
            <StatBlock eyebrow={t('home.cardio_7d')} value="142" unit="min" delta="↓ 8 min" deltaTone="danger"/>
            <div style={{ marginTop: 10 }}><Sparkbars values={[30,0,40,25,0,30,17]} highlight={-1} color="var(--tnf-info)"/></div>
          </Card>
        </div>

        {/* AI coach CTA */}
        <Card onClick={() => openSheet('ai_coach')} style={{
          padding: 18,
          background: 'var(--tnf-gradient-soft)',
          boxShadow: 'var(--tnf-ring-accent)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
              display: 'grid', placeItems: 'center', boxShadow: 'var(--tnf-shadow-accent)',
            }}><IconSparkles size={20}/></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Ton genou droit a 3 alertes</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>
                Pense à remplacer le squat par du split squat cette semaine.
              </div>
            </div>
            <IconChevron size={18} style={{ color: 'var(--tnf-fg-4)' }}/>
          </div>
        </Card>

        {/* Recent PR */}
        <Card>
          <Eyebrow style={{ marginBottom: 10 }}>{t('home.recent_pr')}</Eyebrow>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'var(--tnf-set-amrap-bg)', color: 'var(--tnf-brand-red)',
              display: 'grid', placeItems: 'center',
            }}><IconFlame size={22}/></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Développé couché · 100 kg × 5</div>
              <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 2 }}>+7.5 kg depuis la dernière tentative</div>
            </div>
            <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, color: 'var(--tnf-fg-4)' }}>il y a 2j</div>
          </div>
        </Card>

        {/* Quick links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Card onClick={() => navigate('body_metrics')} style={{ padding: 18 }}>
            <Eyebrow>MENSURATIONS</Eyebrow>
            <div style={{ marginTop: 6, fontSize: 17, fontWeight: 700 }}>82.4 kg · 14.2 %</div>
            <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4 }}>Dernière saisie · hier</div>
          </Card>
          <Card onClick={() => navigate('nutrition')} style={{ padding: 18 }}>
            <Eyebrow>NUTRITION</Eyebrow>
            <div style={{ marginTop: 6, fontSize: 17, fontWeight: 700, fontFamily: 'var(--tnf-font-mono)' }}>1 240 / 2 400</div>
            <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', marginTop: 4 }}>kcal aujourd'hui</div>
          </Card>
        </div>
      </div>
    </div>
  );
};

function greetingFor(name: string): string {
  const h = new Date().getHours();
  if (h < 12) return t('home.morning',   { name });
  if (h < 18) return t('home.afternoon', { name });
  return t('home.evening', { name });
}

function formatToday(): string {
  const days = ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'];
  const months = ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC'];
  const d = new Date();
  return `${days[d.getDay()]} · ${d.getDate()} ${months[d.getMonth()]}`;
}
