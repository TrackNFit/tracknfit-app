// src/components/ui/icons.tsx
// Lucide-style stroke icons. currentColor. 1.75 px @ 24.

import React from 'react';

type P = { size?: number; stroke?: number; style?: React.CSSProperties; className?: string };

const Wrap: React.FC<P & { children: React.ReactNode }> = ({ children, size = 24, stroke = 1.75, style, className }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style} className={className}>
    {children}
  </svg>
);

export const IconHome      = (p: P) => <Wrap {...p}><path d="M3 9.5 12 3l9 6.5V21h-5v-7h-6v7H3z"/></Wrap>;
export const IconCalendar  = (p: P) => <Wrap {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></Wrap>;
export const IconChart     = (p: P) => <Wrap {...p}><path d="M3 3v18h18"/><path d="M7 14v3M12 9v8M17 5v12"/></Wrap>;
export const IconUser      = (p: P) => <Wrap {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></Wrap>;
export const IconPlus      = (p: P) => <Wrap {...p}><path d="M12 5v14M5 12h14"/></Wrap>;
export const IconPlay      = (p: P) => <Wrap {...p}><polygon points="6 4 20 12 6 20 6 4"/></Wrap>;
export const IconPause     = (p: P) => <Wrap {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></Wrap>;
export const IconFlame     = (p: P) => <Wrap {...p}><path d="M12 2c1 4 4 6 4 10a4 4 0 0 1-8 0c0-2 1-3 1-5 0 0 2 1 3 3 0-3 0-5 0-8z"/></Wrap>;
export const IconSparkles  = (p: P) => <Wrap {...p}><path d="M12 3l1.6 3.6 3.9.6-2.8 2.8.7 3.9L12 12.1l-3.4 1.8.7-3.9L6.5 7.2l3.9-.6z"/><path d="M19 14l.6 1.4 1.4.6-1.4.6L19 18l-.6-1.4-1.4-.6 1.4-.6z"/></Wrap>;
export const IconSearch    = (p: P) => <Wrap {...p}><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.5" y2="16.5"/></Wrap>;
export const IconBell      = (p: P) => <Wrap {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></Wrap>;
export const IconHeart     = (p: P) => <Wrap {...p}><path d="M3 12h3l3-7 4 14 3-7h5"/></Wrap>;
export const IconChevron   = (p: P) => <Wrap {...p}><polyline points="9 6 15 12 9 18"/></Wrap>;
export const IconChevronDown = (p: P) => <Wrap {...p}><polyline points="6 9 12 15 18 9"/></Wrap>;
export const IconCheck     = (p: P) => <Wrap {...p}><polyline points="5 12 10 17 19 7"/></Wrap>;
export const IconClose     = (p: P) => <Wrap {...p}><path d="M6 6l12 12M18 6 6 18"/></Wrap>;
export const IconArrowUp   = (p: P) => <Wrap {...p}><path d="M12 19V5M5 12l7-7 7 7"/></Wrap>;
export const IconArrowDown = (p: P) => <Wrap {...p}><path d="M12 5v14M5 12l7 7 7-7"/></Wrap>;
export const IconClock     = (p: P) => <Wrap {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Wrap>;
export const IconMore      = (p: P) => <Wrap {...p}><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/></Wrap>;
export const IconRuler     = (p: P) => <Wrap {...p}><path d="m21.3 8.7-12 12a2 2 0 0 1-2.8 0l-3.2-3.2a2 2 0 0 1 0-2.8l12-12a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/></Wrap>;
export const IconSend      = (p: P) => <Wrap {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></Wrap>;
export const IconSettings  = (p: P) => <Wrap {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H8a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></Wrap>;
export const IconCamera    = (p: P) => <Wrap {...p}><path d="M3 7a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></Wrap>;
export const IconShield    = (p: P) => <Wrap {...p}><path d="M12 3 4 6v6c0 4.4 3 8.2 8 9 5-.8 8-4.6 8-9V6z"/></Wrap>;
export const IconBand      = (p: P) => <Wrap {...p}><path d="M3 12h3M18 12h3M7 8h10M7 16h10M9 4l-2 4M15 4l2 4M9 20l-2-4M15 20l2-4"/></Wrap>;
export const IconShare     = (p: P) => <Wrap {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></Wrap>;
export const IconTrash     = (p: P) => <Wrap {...p}><polyline points="3 6 5 6 21 6"/><path d="M19 6 17.7 19a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></Wrap>;
export const IconDumbbell  = (p: P) => <Wrap {...p}><path d="M6 5v14M3 8v8M18 5v14M21 8v8M6 12h12"/></Wrap>;
export const IconApple     = (p: P) => (
  <svg viewBox="0 0 24 24" width={p.size || 24} height={p.size || 24} fill="currentColor" style={p.style} className={p.className}>
    <path d="M16.5 1.4c0 1.2-.5 2.4-1.3 3.3-.9 1-2.4 1.8-3.6 1.7-.2-1.2.4-2.4 1.2-3.3.9-1 2.4-1.7 3.7-1.7zm4 16.4c-.7 1.5-1 2.1-1.8 3.5-1.2 1.9-2.9 4.3-5 4.3-1.9 0-2.4-1.2-4.9-1.2s-3 1.2-4.9 1.2c-2.1 0-3.7-2.1-4.9-4-3.4-5.3-3.7-11.6-1.7-15 1.5-2.5 3.8-3.9 6-3.9 2.2 0 3.6 1.2 5.4 1.2 1.8 0 2.9-1.2 5.4-1.2 2 0 4.1 1.1 5.6 3-4.9 2.7-4.1 9.7.8 12.1z"/>
  </svg>
);
export const IconGoogle    = (p: P) => <svg viewBox="0 0 24 24" width={p.size || 24} height={p.size || 24} style={p.style}><path fill="#EA4335" d="M5.3 9.6 4 13.7l-4 .1A12 12 0 0 1 0 6.7l3.6.7z"/><path fill="#FBBC04" d="M23.7 9.8a12 12 0 0 1-.05 4.5l-4-.4-.6-2.6a7.2 7.2 0 0 0-.2-1.4z"/><path fill="#4285F4" d="M23.7 9.8h-11.5v4.7h6.6a5.6 5.6 0 0 1-2.4 3.7l3.8 3a11.7 11.7 0 0 0 3.5-11.4z"/><path fill="#34A853" d="M16.3 18.2a7.2 7.2 0 0 1-10.7-3.8l-4 3.1A12 12 0 0 0 12 24c2.9 0 5.6-1 7.7-2.7z"/></svg>;
