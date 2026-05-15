// src/components/ui/tnf.tsx
// TrackNFit atom library. Every screen composes from these. Everything respects
// tokens from colors_and_type.css. No emoji, no ad-hoc colors.

import React from 'react';
import { IconChevron, IconClose, IconCheck } from './icons';

// ============================================================
// Buttons
// ============================================================
type BtnCommon = {
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  full?: boolean;
  disabled?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
  type?: 'button' | 'submit';
};

const sizeMap = {
  sm: { padX: 14, padY: 9, fs: 13 },
  md: { padX: 22, padY: 13, fs: 15 },
  lg: { padX: 26, padY: 17, fs: 16 },
};

function btnBase(size: 'sm' | 'md' | 'lg', full?: boolean, disabled?: boolean): React.CSSProperties {
  const s = sizeMap[size];
  return {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontFamily: 'var(--tnf-font-sans)', fontWeight: 600, fontSize: s.fs,
    padding: `${s.padY}px ${s.padX}px`, borderRadius: 999, letterSpacing: '-0.01em',
    width: full ? '100%' : undefined,
    opacity: disabled ? 0.4 : 1, pointerEvents: disabled ? 'none' : 'auto',
    transition: 'transform var(--tnf-dur-fast) var(--tnf-ease-ios), box-shadow var(--tnf-dur-base)',
    whiteSpace: 'nowrap',
  };
}

export const Button: React.FC<BtnCommon> = ({ children, onClick, full, disabled, leading, trailing, size = 'md', style, type }) => (
  <button type={type || 'button'} onClick={onClick} className="tnf-press" style={{
    ...btnBase(size, full, disabled),
    background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)',
    boxShadow: 'var(--tnf-shadow-accent)',
    border: 0, ...style,
  }}>{leading}{children}{trailing}</button>
);

export const ButtonTonal: React.FC<BtnCommon> = ({ children, onClick, full, disabled, leading, trailing, size = 'md', style, type }) => (
  <button type={type || 'button'} onClick={onClick} className="tnf-press" style={{
    ...btnBase(size, full, disabled),
    background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)', border: 0,
    ...style,
  }}>{leading}{children}{trailing}</button>
);

export const ButtonGhost: React.FC<BtnCommon> = ({ children, onClick, full, disabled, leading, trailing, size = 'md', style, type }) => (
  <button type={type || 'button'} onClick={onClick} className="tnf-press" style={{
    ...btnBase(size, full, disabled),
    background: 'transparent', color: 'var(--tnf-fg-1)', border: 0,
    ...style,
  }}>{leading}{children}{trailing}</button>
);

export const ButtonInverse: React.FC<BtnCommon> = ({ children, onClick, full, disabled, leading, trailing, size = 'md', style, type }) => (
  <button type={type || 'button'} onClick={onClick} className="tnf-press" style={{
    ...btnBase(size, full, disabled),
    background: 'var(--tnf-fg-1)', color: 'var(--tnf-bg)', border: 0,
    ...style,
  }}>{leading}{children}{trailing}</button>
);

export const ButtonDanger: React.FC<BtnCommon> = ({ children, onClick, full, disabled, leading, trailing, size = 'md', style, type }) => (
  <button type={type || 'button'} onClick={onClick} className="tnf-press" style={{
    ...btnBase(size, full, disabled),
    background: 'var(--tnf-danger)', color: 'var(--tnf-fg-on-accent)', border: 0,
    ...style,
  }}>{leading}{children}{trailing}</button>
);

export const IconButton: React.FC<{ children: React.ReactNode; onClick?: () => void; size?: number; style?: React.CSSProperties; aria?: string }>
= ({ children, onClick, size = 40, style, aria }) => (
  <button aria-label={aria} onClick={onClick} className="tnf-press" style={{
    width: size, height: size, borderRadius: '50%',
    background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-1)',
    display: 'grid', placeItems: 'center', border: 0,
    flexShrink: 0,
    ...style,
  }}>{children}</button>
);

// ============================================================
// Card surface
// ============================================================
export const Card: React.FC<{ children: React.ReactNode; dark?: boolean; onClick?: () => void; style?: React.CSSProperties }>
= ({ children, dark, onClick, style }) => (
  <div onClick={onClick} className={onClick ? 'tnf-press' : ''} style={{
    background: dark ? 'var(--tnf-card-dark-bg)' : 'var(--tnf-surface-1)',
    color: dark ? 'var(--tnf-fg-on-dark)' : 'var(--tnf-fg-1)',
    borderRadius: 18, padding: 20,
    boxShadow: 'var(--tnf-shadow-md)',
    ...style,
  }}>{children}</div>
);

// ============================================================
// Typography helpers
// ============================================================
export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }>
= ({ children, dark, style }) => (
  <div className="tnf-eyebrow" style={{ color: dark ? 'var(--tnf-fg-on-dark-soft)' : undefined, ...style }}>{children}</div>
);

export const StatBlock: React.FC<{ value: React.ReactNode; unit?: string; eyebrow?: string; delta?: string; deltaTone?: 'success'|'danger'|'info'|'neutral'; size?: 'sm'|'md'|'lg' }>
= ({ value, unit, eyebrow, delta, deltaTone = 'success', size = 'md' }) => {
  const fs = size === 'lg' ? 36 : size === 'sm' ? 22 : 28;
  const deltaColor = deltaTone === 'success' ? 'var(--tnf-success)'
                  : deltaTone === 'danger'  ? 'var(--tnf-danger)'
                  : deltaTone === 'info'    ? 'var(--tnf-info)' : 'var(--tnf-fg-3)';
  return (
    <div>
      {eyebrow && <Eyebrow style={{ marginBottom: 4 }}>{eyebrow}</Eyebrow>}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <div style={{
          fontFamily: 'var(--tnf-font-mono)', fontWeight: 600, fontSize: fs,
          letterSpacing: '-0.025em', lineHeight: 1, fontVariantNumeric: 'tabular-nums',
        }}>{value}</div>
        {unit && <div style={{ fontSize: 12, color: 'var(--tnf-fg-3)', fontWeight: 500 }}>{unit}</div>}
      </div>
      {delta && <div style={{ fontFamily: 'var(--tnf-font-mono)', fontSize: 12, marginTop: 4, color: deltaColor }}>{delta}</div>}
    </div>
  );
};

// ============================================================
// Pills / chips / badges
// ============================================================
export const Chip: React.FC<{ children: React.ReactNode; on?: boolean; onClick?: () => void; style?: React.CSSProperties }>
= ({ children, on, onClick, style }) => (
  <button onClick={onClick} className="tnf-press" style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '8px 14px', borderRadius: 10, border: 0,
    background: on ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
    color: on ? 'var(--tnf-bg)' : 'var(--tnf-fg-2)',
    fontSize: 13, fontWeight: 500, fontFamily: 'var(--tnf-font-sans)',
    whiteSpace: 'nowrap', ...style,
  }}>{children}</button>
);

export type BadgeTone = 'pr' | 'success' | 'danger' | 'info' | 'warning' | 'neutral' | 'live';
export const Badge: React.FC<{ tone?: BadgeTone; children: React.ReactNode; style?: React.CSSProperties }>
= ({ tone = 'neutral', children, style }) => {
  const map: Record<BadgeTone, React.CSSProperties> = {
    pr:      { background: 'var(--tnf-gradient-perf)', color: 'var(--tnf-fg-on-accent)' },
    success: { background: 'var(--tnf-success-soft)',  color: 'var(--tnf-success-fg)' },
    danger:  { background: 'var(--tnf-danger-soft)',   color: 'var(--tnf-danger-fg)' },
    info:    { background: 'var(--tnf-info-soft)',     color: 'var(--tnf-info-fg)' },
    warning: { background: 'var(--tnf-warning-soft)',  color: 'var(--tnf-warning-fg)' },
    neutral: { background: 'var(--tnf-surface-2)',     color: 'var(--tnf-fg-2)' },
    live:    { background: 'var(--tnf-set-amrap-bg)',  color: 'var(--tnf-brand-red)' },
  };
  return <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 4,
    padding: '3px 9px', borderRadius: 999, fontSize: 10.5, fontWeight: 700,
    letterSpacing: '0.04em', whiteSpace: 'nowrap', ...map[tone], ...style,
  }}>{children}</span>;
};

// ============================================================
// Segmented control
// ============================================================
export function Segmented<T extends string>({ options, value, onChange }: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div style={{
      display: 'inline-flex', padding: 4, gap: 2, borderRadius: 12,
      background: 'var(--tnf-surface-2)',
    }}>
      {options.map(o => {
        const on = value === o.id;
        return (
          <button key={o.id} onClick={() => onChange(o.id)} className="tnf-press" style={{
            padding: '8px 14px', borderRadius: 9,
            background: on ? 'var(--tnf-bg)' : 'transparent',
            color: on ? 'var(--tnf-fg-1)' : 'var(--tnf-fg-3)',
            fontSize: 13, fontWeight: 600, border: 0,
            boxShadow: on ? 'var(--tnf-shadow-sm)' : 'none',
          }}>{o.label}</button>
        );
      })}
    </div>
  );
}

// ============================================================
// Apple-style switch
// ============================================================
export const Switch: React.FC<{ checked: boolean; onChange: (b: boolean) => void; }>
= ({ checked, onChange }) => (
  <button onClick={() => onChange(!checked)} aria-pressed={checked} style={{
    width: 51, height: 31, borderRadius: 999, border: 0,
    background: checked ? 'var(--tnf-success)' : 'var(--tnf-surface-3)',
    position: 'relative', transition: 'background var(--tnf-dur-base) var(--tnf-ease-ios)',
  }}>
    <span style={{
      position: 'absolute', top: 2, left: checked ? 22 : 2,
      width: 27, height: 27, borderRadius: '50%', background: 'var(--tnf-fg-on-accent)',
      boxShadow: 'var(--tnf-shadow-sm)',
      transition: 'left var(--tnf-dur-base) var(--tnf-ease-ios)',
    }}/>
  </button>
);

// ============================================================
// Inputs
// ============================================================
export const TextField: React.FC<{
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'number';
  inputMode?: 'numeric' | 'decimal' | 'text';
  autoFocus?: boolean;
  error?: string;
  trailing?: React.ReactNode;
}> = ({ label, value, onChange, placeholder, type = 'text', inputMode, autoFocus, error, trailing }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    {label && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--tnf-fg-3)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</span>}
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '14px 16px', borderRadius: 12,
      background: 'var(--tnf-surface-2)',
      border: '1px solid transparent',
      transition: 'border-color var(--tnf-dur-fast), background var(--tnf-dur-fast)',
      ...(error ? { borderColor: 'var(--tnf-danger)' } : {}),
    }}>
      <input
        type={type}
        value={value}
        autoFocus={autoFocus}
        inputMode={inputMode}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          flex: 1, border: 0, background: 'transparent', outline: 'none',
          fontFamily: 'var(--tnf-font-sans)', fontSize: 16, color: 'var(--tnf-fg-1)',
          minWidth: 0,
        }}
      />
      {trailing}
    </div>
    {error && <span style={{ fontSize: 12, color: 'var(--tnf-danger)' }}>{error}</span>}
  </label>
);

export const BigNumberInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  unit?: string;
}> = ({ value, onChange, unit }) => (
  <div style={{
    display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8,
    padding: 24, borderRadius: 18, background: 'var(--tnf-surface-1)',
  }}>
    <input
      value={value}
      inputMode="decimal"
      onChange={(e) => onChange(e.target.value)}
      style={{
        fontFamily: 'var(--tnf-font-mono)', fontSize: 64, fontWeight: 600,
        letterSpacing: '-0.03em', textAlign: 'center', width: 200,
        background: 'transparent', border: 0, outline: 'none', color: 'var(--tnf-fg-1)',
        fontVariantNumeric: 'tabular-nums',
      }}
    />
    {unit && <span style={{ fontSize: 18, color: 'var(--tnf-fg-3)', fontWeight: 500 }}>{unit}</span>}
  </div>
);

// ============================================================
// Screen header (title + eyebrow + trailing)
// ============================================================
export const ScreenHeader: React.FC<{
  title: string;
  eyebrow?: string;
  trailing?: React.ReactNode;
  back?: () => void;
}> = ({ title, eyebrow, trailing, back }) => (
  <div style={{
    paddingTop: 'var(--tnf-header-top)',
    padding: 'var(--tnf-header-top) 20px 14px',
    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12,
  }}>
    <div style={{ minWidth: 0, flex: 1 }}>
      {back && (
        <button onClick={back} className="tnf-press" style={{
          display: 'inline-flex', alignItems: 'center', gap: 2,
          color: 'var(--tnf-fg-1)', fontWeight: 600, fontSize: 15,
          marginBottom: 8, background: 'transparent', border: 0, padding: 0,
        }}>
          <IconChevron size={20} style={{ transform: 'rotate(180deg)' }}/>
          Retour
        </button>
      )}
      {eyebrow && <Eyebrow style={{ marginBottom: 4 }}>{eyebrow}</Eyebrow>}
      <h1 style={{
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{title}</h1>
    </div>
    {trailing}
  </div>
);

// ============================================================
// List row (used in settings, lists)
// ============================================================
export const ListRow: React.FC<{
  leading?: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  onClick?: () => void;
  chevron?: boolean;
  destructive?: boolean;
}> = ({ leading, title, subtitle, trailing, onClick, chevron, destructive }) => (
  <button onClick={onClick} className={onClick ? 'tnf-press' : ''} style={{
    display: 'flex', alignItems: 'center', gap: 14,
    width: '100%', padding: '14px 18px',
    background: 'transparent', border: 0, textAlign: 'left',
    color: destructive ? 'var(--tnf-danger)' : 'var(--tnf-fg-1)',
    borderTop: '0.5px solid var(--tnf-border-1)',
  }}>
    {leading}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 15, fontWeight: 500 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 12, color: 'var(--tnf-fg-4)', marginTop: 2 }}>{subtitle}</div>}
    </div>
    {trailing}
    {chevron && <IconChevron size={16} style={{ color: 'var(--tnf-fg-5)' }}/>}
  </button>
);

// ============================================================
// Bottom sheet (controlled)
// ============================================================
export const BottomSheet: React.FC<{
  open: boolean;
  onClose?: () => void;
  height?: string;     // ex: '88%' or '420px'
  children: React.ReactNode;
  hideHandle?: boolean;
  fullScreen?: boolean;
}> = ({ open, onClose, height = '88%', children, hideHandle, fullScreen }) => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 70, pointerEvents: open ? 'auto' : 'none' }}>
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'var(--tnf-scrim)',
      opacity: open ? 1 : 0,
      transition: 'opacity var(--tnf-dur-base) var(--tnf-ease-ios)',
    }}/>
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      height: fullScreen ? '100%' : height,
      background: 'var(--tnf-bg-elevated)', color: 'var(--tnf-fg-1)',
      borderRadius: fullScreen ? 0 : '24px 24px 0 0',
      transform: open ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform var(--tnf-dur-slow) var(--tnf-ease-ios)',
      display: 'flex', flexDirection: 'column',
      boxShadow: 'var(--tnf-shadow-lg)',
      overflow: 'hidden',
    }}>
      {!hideHandle && !fullScreen && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 2px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--tnf-surface-3)' }}/>
        </div>
      )}
      {children}
    </div>
  </div>
);

// ============================================================
// Empty state
// ============================================================
export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  message?: string;
  cta?: React.ReactNode;
}> = ({ icon, title, message, cta }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    textAlign: 'center', padding: '64px 32px', gap: 12,
  }}>
    {icon && <div style={{
      width: 56, height: 56, borderRadius: 16,
      background: 'var(--tnf-surface-2)', color: 'var(--tnf-fg-3)',
      display: 'grid', placeItems: 'center',
    }}>{icon}</div>}
    <h3 style={{ marginTop: 4 }}>{title}</h3>
    {message && <p className="tnf-body-sm" style={{ maxWidth: 280 }}>{message}</p>}
    {cta && <div style={{ marginTop: 8 }}>{cta}</div>}
  </div>
);

// ============================================================
// Progress bar
// ============================================================
export const Progress: React.FC<{ value: number; max?: number; color?: string }>
= ({ value, max = 100, color = 'var(--tnf-gradient-perf)' }) => (
  <div style={{
    width: '100%', height: 8, borderRadius: 4,
    background: 'var(--tnf-surface-2)', overflow: 'hidden',
  }}>
    <div style={{
      width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`,
      height: '100%', background: color, borderRadius: 4,
      transition: 'width var(--tnf-dur-slow) var(--tnf-ease-ios)',
    }}/>
  </div>
);

// ============================================================
// Section header
// ============================================================
export const Section: React.FC<{ title?: string; action?: React.ReactNode; children: React.ReactNode; style?: React.CSSProperties }>
= ({ title, action, children, style }) => (
  <section style={{ marginTop: 18, ...style }}>
    {title && (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 8px' }}>
        <Eyebrow>{title}</Eyebrow>
        {action}
      </div>
    )}
    <div style={{ padding: '0 20px' }}>{children}</div>
  </section>
);

// ============================================================
// Avatar (initials, with optional gradient ring)
// ============================================================
export const Avatar: React.FC<{ initials: string; size?: number; gradient?: boolean }>
= ({ initials, size = 44, gradient = true }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: gradient ? 'var(--tnf-gradient-perf)' : 'var(--tnf-surface-2)',
    color: gradient ? 'var(--tnf-fg-on-accent)' : 'var(--tnf-fg-2)',
    display: 'grid', placeItems: 'center',
    fontWeight: 800, fontSize: size * 0.36, fontFamily: 'var(--tnf-font-sans)',
    letterSpacing: '-0.01em',
    flexShrink: 0,
  }}>{initials}</div>
);
