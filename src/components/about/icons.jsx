const Svg = ({ children, sw = 1.8, ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

/* ---- цифры ---- */
export const Calendar = (p) => (
  <Svg {...p}>
    <path d="M4 6h16v14H4z" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </Svg>
);
export const Users = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M16 14.2c2.4.2 4.2 1.8 5 4.8" />
  </Svg>
);
export const Grid = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </Svg>
);
export const Building = (p) => (
  <Svg {...p}>
    <path d="M4 21V5l8-2v18" />
    <path d="M12 9h8v12" />
    <path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2" />
    <path d="M2 21h20" />
  </Svg>
);

/* ---- направления ---- */
export const Camera = (p) => (
  <Svg {...p}>
    <path d="M3 7l13 4-2 5L3 12z" />
    <path d="M16 11l4-1.5v5L15 14" />
    <path d="M6 13v6H3" />
  </Svg>
);
export const Flame = (p) => (
  <Svg {...p}>
    <path d="M12 3c3 3 6 5.5 6 10a6 6 0 0 1-12 0c0-2.5 1.2-4.2 2.6-5.6.3 2 1.2 3 2.4 3.6C10.6 8 11 5.5 12 3z" />
  </Svg>
);
export const AccessCard = (p) => (
  <Svg {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <circle cx="12" cy="10" r="3" />
    <path d="M9 16h6" />
  </Svg>
);
export const Turnstile = (p) => (
  <Svg {...p}>
    <path d="M3 21V9h4v12" />
    <path d="M7 12h14" />
    <path d="M10 12l2-3M14 12l2-3M18 12l2-3" />
  </Svg>
);
export const Home = (p) => (
  <Svg {...p}>
    <path d="M3 11l9-7 9 7" />
    <path d="M5 10v10h14V10" />
    <rect x="10" y="13" width="4" height="4" rx="1" />
  </Svg>
);
export const Panel = (p) => (
  <Svg {...p}>
    <rect x="2" y="4" width="20" height="13" rx="2" />
    <path d="M8 21h8M12 17v4" />
    <path d="M10 9.5l2 2 3-3" />
  </Svg>
);

/* ---- этапы / отделы ---- */
export const Pencil = (p) => (
  <Svg {...p}>
    <path d="M3 21l3.5-1 11-11-2.5-2.5-11 11z" />
    <path d="M14 5.5L16.5 3 21 7.5 18.5 10" />
  </Svg>
);
export const Box = (p) => (
  <Svg {...p}>
    <path d="M3 7l9-4 9 4-9 4z" />
    <path d="M3 7v10l9 4 9-4V7" />
    <path d="M12 11v10" />
  </Svg>
);
export const Wrench = (p) => (
  <Svg {...p}>
    <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3 18l3 3 6.2-6.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z" />
  </Svg>
);
export const Gear = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
  </Svg>
);
export const Hardhat = (p) => (
  <Svg {...p}>
    <path d="M4 14a8 8 0 0 1 16 0" />
    <path d="M2 14h20v3H2z" />
    <path d="M10 6V4h4v2" />
  </Svg>
);
export const Chart = (p) => (
  <Svg {...p}>
    <path d="M3 21h18" />
    <path d="M6 17V11M11 17V7M16 17v-4M21 17V4" />
  </Svg>
);
export const Megaphone = (p) => (
  <Svg {...p}>
    <path d="M3 10v4h4l7 4V6L7 10z" />
    <path d="M17 9a4 4 0 0 1 0 6" />
  </Svg>
);
export const Calculator = (p) => (
  <Svg {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v4" />
  </Svg>
);
export const Chat = (p) => (
  <Svg {...p}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9h8M8 12h5" />
  </Svg>
);
export const Rocket = (p) => (
  <Svg {...p}>
    <path d="M12 15l-3-3c1-4 4-8 10-9-1 6-5 9-9 10" />
    <path d="M9 12l-4 1-2 4 4-1M12 15l-1 4-4 2 1-4" />
  </Svg>
);
export const Route = (p) => (
  <Svg {...p}>
    <circle cx="6" cy="19" r="2" />
    <circle cx="18" cy="5" r="2" />
    <path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7" />
  </Svg>
);

/* ---- прочее ---- */
export const ArrowRight = (p) => (
  <Svg sw={2} {...p}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </Svg>
);
export const Check = (p) => (
  <Svg sw={2.2} {...p}>
    <path d="M5 12l5 5L20 7" />
  </Svg>
);
export const ShieldCheck = (p) => (
  <Svg {...p}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
);
export const Shield = (p) => (
  <Svg {...p}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
  </Svg>
);
export const Handshake = (p) => (
  <Svg {...p}>
    <path d="M7 11l3-3a2 2 0 0 1 3 0l5 5" />
    <path d="M3 12l4-4 5 5-4 4z" />
    <path d="M14 8l3-3 4 4-3 3" />
  </Svg>
);
export const Star = (p) => (
  <Svg {...p}>
    <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />
  </Svg>
);
export const Lock = (p) => (
  <Svg {...p}>
    <path d="M7 11V8a5 5 0 0 1 10 0v3" />
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <circle cx="12" cy="16" r="1.5" />
  </Svg>
);
export const Doc = (p) => (
  <Svg {...p}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </Svg>
);
export const Target = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" />
  </Svg>
);
export const Pin = (p) => (
  <Svg {...p}>
    <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </Svg>
);
export const Phone = (p) => (
  <Svg {...p}>
    <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2" />
  </Svg>
);
export const Cap = (p) => (
  <Svg {...p}>
    <path d="M2 9l10-5 10 5-10 5z" />
    <path d="M6 11v5c2 2 10 2 12 0v-5" />
  </Svg>
);
export const Clock = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);
