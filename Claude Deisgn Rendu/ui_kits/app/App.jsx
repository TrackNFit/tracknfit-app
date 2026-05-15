// App.jsx — composes the screens into a clickable mobile prototype.

function PhoneFrame({ children }) {
  return (
    <div style={{
      width: 390, height: 844, position: 'relative',
      borderRadius: 52, overflow: 'hidden',
      background: '#FFFFFF',
      boxShadow: '0 0 0 12px #0A0A0B, 0 0 0 13px #2A2A2D, 0 40px 80px rgba(10,10,11,0.30)',
    }}>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
        width: 122, height: 36, borderRadius: 22, background: '#000', zIndex: 50,
      }}/>
      {/* Status bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 40,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px', paddingTop: 18,
        fontFamily: '-apple-system, system-ui', fontWeight: 600, fontSize: 15,
        color: 'var(--tnf-fg-1)',
      }}>
        <div>9:41</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="6" width="3" height="5" rx="0.7" fill="currentColor"/><rect x="4.5" y="4" width="3" height="7" rx="0.7" fill="currentColor"/><rect x="9" y="2" width="3" height="9" rx="0.7" fill="currentColor"/><rect x="13.5" y="0" width="3" height="11" rx="0.7" fill="currentColor"/></svg>
          <svg width="24" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" stroke="currentColor" strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="17" height="7" rx="1.5" fill="currentColor"/></svg>
        </div>
      </div>
      {/* Content (scrolls under fixed status bar) */}
      <div style={{
        position: 'absolute', top: 54, left: 0, right: 0, bottom: 0,
        overflowY: 'auto', overflowX: 'hidden',
        fontFamily: 'var(--tnf-font-sans)',
      }}>
        {children}
      </div>
      {/* Home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 3, background: 'rgba(10,10,11,0.35)',
        zIndex: 70, pointerEvents: 'none',
      }}/>
    </div>
  );
}

function App() {
  const [tab, setTab] = React.useState('home');
  const [showSession, setShowSession] = React.useState(false);
  const [showAi, setShowAi] = React.useState(false);
  const [showPaywall, setShowPaywall] = React.useState(false);

  const screen = showSession ? 'session' : tab;

  return (
    <PhoneFrame>
      {screen === 'home'      && <HomeScreen      onSession={() => setShowSession(true)} onAi={() => setShowAi(true)}/>}
      {screen === 'calendar'  && <CalendarScreen/>}
      {screen === 'session'   && <SessionScreen   onFinish={() => setShowSession(false)}/>}
      {screen === 'analytics' && <AnalyticsScreen/>}
      {screen === 'profile'   && <ProfileScreen   onPaywall={() => setShowPaywall(true)}/>}

      {!showSession && <TabBar
        active={tab}
        onChange={setTab}
        onFab={() => setShowSession(true)}
      />}

      <AiCoachSheet  open={showAi}      onClose={() => setShowAi(false)}/>
      <PaywallSheet  open={showPaywall} onClose={() => setShowPaywall(false)}/>
    </PhoneFrame>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App/>);
