// Icons.jsx — Lucide-style icons used across TrackNFit screens.
// Single-color, currentColor stroke, 1.75px at 24, rounded caps.

const Icon = ({ children, size = 24, stroke = 1.75, style }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    {children}
  </svg>
);

const IconHome      = (p) => <Icon {...p}><path d="M3 9.5 12 3l9 6.5V21h-5v-7h-6v7H3z"/></Icon>;
const IconCalendar  = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></Icon>;
const IconChart     = (p) => <Icon {...p}><path d="M3 3v18h18"/><path d="M7 14v3M12 9v8M17 5v12"/></Icon>;
const IconUser      = (p) => <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></Icon>;
const IconPlus      = (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>;
const IconPlay      = (p) => <Icon {...p}><polygon points="6 4 20 12 6 20 6 4"/></Icon>;
const IconPause     = (p) => <Icon {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></Icon>;
const IconFlame     = (p) => <Icon {...p}><path d="M12 2c1 4 4 6 4 10a4 4 0 0 1-8 0c0-2 1-3 1-5 0 0 2 1 3 3 0-3 0-5 0-8z"/></Icon>;
const IconSparkles  = (p) => <Icon {...p}><path d="M12 3l1.6 3.6 3.9.6-2.8 2.8.7 3.9L12 12.1l-3.4 1.8.7-3.9L6.5 7.2l3.9-.6z"/><path d="M19 14l.6 1.4 1.4.6-1.4.6L19 18l-.6-1.4-1.4-.6 1.4-.6z"/></Icon>;
const IconSearch    = (p) => <Icon {...p}><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.5" y2="16.5"/></Icon>;
const IconBell      = (p) => <Icon {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></Icon>;
const IconHeart     = (p) => <Icon {...p}><path d="M3 12h3l3-7 4 14 3-7h5"/></Icon>;
const IconChevron   = (p) => <Icon {...p}><polyline points="9 6 15 12 9 18"/></Icon>;
const IconCheck     = (p) => <Icon {...p}><polyline points="5 12 10 17 19 7"/></Icon>;
const IconClose     = (p) => <Icon {...p}><path d="M6 6l12 12M18 6 6 18"/></Icon>;
const IconArrowUp   = (p) => <Icon {...p}><path d="M12 19V5M5 12l7-7 7 7"/></Icon>;
const IconArrowDown = (p) => <Icon {...p}><path d="M12 5v14M5 12l7 7 7-7"/></Icon>;
const IconClock     = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>;
const IconMore      = (p) => <Icon {...p}><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/></Icon>;
const IconRuler     = (p) => <Icon {...p}><path d="m21.3 8.7-12 12a2 2 0 0 1-2.8 0l-3.2-3.2a2 2 0 0 1 0-2.8l12-12a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/></Icon>;
const IconSend      = (p) => <Icon {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></Icon>;

Object.assign(window, {
  Icon,
  IconHome, IconCalendar, IconChart, IconUser, IconPlus, IconPlay, IconPause,
  IconFlame, IconSparkles, IconSearch, IconBell, IconHeart, IconChevron,
  IconCheck, IconClose, IconArrowUp, IconArrowDown, IconClock, IconMore,
  IconRuler, IconSend,
});
