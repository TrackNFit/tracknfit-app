// Primitives.jsx — buttons, cards, chips, headers, etc.

const tnfStyles = {
  btnBase: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, fontFamily: 'var(--tnf-font-sans)', fontWeight: 600,
    fontSize: 15, border: 0, cursor: 'pointer', padding: '14px 22px',
    borderRadius: 999, letterSpacing: '-0.01em',
    transition: 'transform 140ms var(--tnf-ease-ios), box-shadow 200ms',
  },
};

function TnfPrimaryButton({ children, onClick, full, style, leading, trailing }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...tnfStyles.btnBase,
        background: 'var(--tnf-gradient-perf)',
        color: '#fff',
        boxShadow: '0 12px 32px rgba(255,45,85,0.28)',
        width: full ? '100%' : undefined,
        ...style,
      }}
    >
      {leading}{children}{trailing}
    </button>
  );
}

function TnfTonalButton({ children, onClick, full, style, leading }) {
  return (
    <button onClick={onClick} style={{
      ...tnfStyles.btnBase,
      background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)',
      width: full ? '100%' : undefined, ...style,
    }}>{leading}{children}</button>
  );
}

function TnfGhostButton({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      ...tnfStyles.btnBase, background: 'transparent',
      color: 'var(--tnf-fg-1)', padding: '10px 14px', ...style,
    }}>{children}</button>
  );
}

function TnfCard({ children, style, dark, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: dark ? '#0A0A0B' : 'var(--tnf-surface-1)',
      color: dark ? '#fff' : 'var(--tnf-fg-1)',
      borderRadius: 18, padding: 20,
      boxShadow: '0 8px 24px rgba(10,10,11,0.06)',
      ...style,
    }}>{children}</div>
  );
}

function TnfEyebrow({ children, dark, style }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 700,
      letterSpacing: '0.10em', textTransform: 'uppercase',
      color: dark ? 'rgba(255,255,255,0.6)' : 'var(--tnf-fg-3)',
      ...style,
    }}>{children}</div>
  );
}

function TnfChip({ children, on, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '8px 14px', borderRadius: 10, border: 0,
      background: on ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
      color: on ? '#fff' : 'var(--tnf-fg-2)',
      fontSize: 13, fontWeight: 500, fontFamily: 'var(--tnf-font-sans)',
      cursor: 'pointer', ...style,
    }}>{children}</button>
  );
}

function TnfBadge({ children, tone = 'neutral', style }) {
  const tones = {
    pr:       { background: 'var(--tnf-gradient-perf)', color: '#fff', whiteSpace: 'nowrap' },
    success:  { background: 'rgba(52,199,89,0.14)', color: '#1E8F3C' },
    danger:   { background: 'rgba(255,59,48,0.12)', color: '#C8261D' },
    info:     { background: 'rgba(10,132,255,0.12)', color: '#0260C8' },
    warning:  { background: 'rgba(255,159,10,0.16)', color: '#A56000' },
    neutral:  { background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-2)' },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '4px 9px', borderRadius: 999, fontSize: 11, fontWeight: 700,
      letterSpacing: '0.02em', ...tones[tone], ...style,
    }}>{children}</span>
  );
}

function TnfScreenHeader({ title, eyebrow, trailing, style }) {
  return (
    <div style={{
      padding: '18px 20px 16px',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      gap: 12, ...style,
    }}>
      <div style={{ minWidth: 0, flex: 1 }}>
        {eyebrow && <TnfEyebrow style={{ marginBottom: 4 }}>{eyebrow}</TnfEyebrow>}
        <div style={{
          fontSize: 30, fontWeight: 800, letterSpacing: '-0.028em', lineHeight: 1.05,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{title}</div>
      </div>
      {trailing}
    </div>
  );
}

function TnfStat({ value, unit, eyebrow, delta, deltaTone = 'success', style }) {
  return (
    <div style={style}>
      {eyebrow && <TnfEyebrow style={{ marginBottom: 4 }}>{eyebrow}</TnfEyebrow>}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div style={{
          fontFamily: 'var(--tnf-font-mono)', fontWeight: 600,
          fontSize: 30, letterSpacing: '-0.025em', lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}>{value}</div>
        {unit && <div style={{ fontSize: 13, color: 'var(--tnf-fg-3)', fontWeight: 500 }}>{unit}</div>}
      </div>
      {delta && (
        <div style={{
          fontFamily: 'var(--tnf-font-mono)', fontSize: 12, marginTop: 4,
          color: deltaTone === 'success' ? 'var(--tnf-success)'
                : deltaTone === 'danger'  ? 'var(--tnf-danger)'
                : 'var(--tnf-info)',
        }}>{delta}</div>
      )}
    </div>
  );
}

function TnfSparkbars({ values = [40, 65, 55, 85, 30, 70, 50], highlight = 3, height = 44, color }) {
  const max = Math.max(...values);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height }}>
      {values.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v / max) * 100}%`,
          background: i === highlight ? (color || 'var(--tnf-brand-red)') : 'var(--tnf-surface-3)',
          borderRadius: 3,
          minHeight: 4,
        }} />
      ))}
    </div>
  );
}

Object.assign(window, {
  TnfPrimaryButton, TnfTonalButton, TnfGhostButton, TnfCard,
  TnfEyebrow, TnfChip, TnfBadge, TnfScreenHeader, TnfStat, TnfSparkbars,
});
