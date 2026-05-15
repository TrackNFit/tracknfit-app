// TabBar.jsx — bottom tab bar with center FAB.

function TabBar({ active, onChange, onFab }) {
  const tabs = [
    { id: 'home',      label: 'Home',      Icon: IconHome },
    { id: 'calendar',  label: 'Calendar',  Icon: IconCalendar },
    { id: 'fab',       fab: true },
    { id: 'analytics', label: 'Analytics', Icon: IconChart },
    { id: 'profile',   label: 'Profile',   Icon: IconUser },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 18px)',
      paddingTop: 8, paddingLeft: 12, paddingRight: 12,
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      background: 'rgba(255,255,255,0.78)',
      backdropFilter: 'blur(24px) saturate(180%)',
      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
      borderTop: '0.5px solid rgba(10,10,11,0.08)',
      zIndex: 30,
    }}>
      {tabs.map((t) => {
        if (t.fab) {
          return (
            <button key={t.id} onClick={onFab} style={{
              width: 56, height: 56, borderRadius: '50%', border: 0,
              background: 'var(--tnf-gradient-perf)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(255,45,85,0.36)',
              marginTop: -14, cursor: 'pointer',
            }}>
              <IconPlus size={26} stroke={2.5}/>
            </button>
          );
        }
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            flex: 1, padding: '6px 4px', border: 0, background: 'transparent',
            color: on ? 'var(--tnf-fg-1)' : 'var(--tnf-fg-4)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            fontSize: 10.5, fontWeight: 600, fontFamily: 'var(--tnf-font-sans)',
            cursor: 'pointer',
          }}>
            <t.Icon size={24} stroke={2}/>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

Object.assign(window, { TabBar });
