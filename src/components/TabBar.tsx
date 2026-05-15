// src/components/TabBar.tsx — bottom tab bar with center FAB. Floats over content.

import React from 'react';
import { useStore, RouteName } from '../stores/useStore';
import { IconHome, IconCalendar, IconChart, IconUser, IconPlus } from './ui/icons';
import { t } from '../core/i18n';

export const TabBar: React.FC = () => {
  const current = useStore((s) => s.stack[s.stack.length - 1].name);
  const navigate = useStore((s) => s.navigate);
  const resetTo = useStore((s) => s.resetTo);

  const go = (name: RouteName) => {
    if (current === name) return;
    resetTo(name);
  };

  const tabs: { id: RouteName; label: string; Icon: React.FC<{ size?: number; stroke?: number }> }[] = [
    { id: 'home',      label: t('tabs.home'),      Icon: IconHome },
    { id: 'calendar',  label: t('tabs.calendar'),  Icon: IconCalendar },
    { id: 'analytics', label: t('tabs.analytics'), Icon: IconChart },
    { id: 'profile',   label: t('tabs.profile'),   Icon: IconUser },
  ];

  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingBottom: 'var(--tnf-tabbar-bottom)',
      paddingTop: 8,
      paddingLeft: 'calc(var(--tnf-safe-left) + 12px)',
      paddingRight: 'calc(var(--tnf-safe-right) + 12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      background: 'var(--tnf-glass-bg)',
      backdropFilter: 'blur(24px) saturate(180%)',
      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
      borderTop: '0.5px solid var(--tnf-glass-border)',
      zIndex: 40,
    }}>
      {tabs.slice(0, 2).map(tab => <TabItem key={tab.id} {...tab} on={current === tab.id} onClick={() => go(tab.id)} />)}
      <FabItem onClick={() => navigate('session_type')} />
      {tabs.slice(2).map(tab => <TabItem key={tab.id} {...tab} on={current === tab.id} onClick={() => go(tab.id)} />)}
    </div>
  );
};

const TabItem: React.FC<{ label: string; Icon: React.FC<{ size?: number; stroke?: number }>; on: boolean; onClick: () => void }>
= ({ label, Icon, on, onClick }) => (
  <button onClick={onClick} className="tnf-press" style={{
    flex: 1, padding: '6px 4px', border: 0, background: 'transparent',
    color: on ? 'var(--tnf-fg-1)' : 'var(--tnf-fg-4)',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
    fontSize: 10.5, fontWeight: 600, fontFamily: 'var(--tnf-font-sans)',
  }}>
    <Icon size={24} stroke={on ? 2.25 : 2} />
    {label}
  </button>
);

const FabItem: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button onClick={onClick} className="tnf-press" style={{
    width: 56, height: 56, borderRadius: '50%', border: 0,
    background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
    display: 'grid', placeItems: 'center', marginTop: -14,
    boxShadow: 'var(--tnf-shadow-accent)',
    flexShrink: 0,
  }}>
    <IconPlus size={26} stroke={2.5}/>
  </button>
);
