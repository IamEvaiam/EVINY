type P = { size?: number };

export const TikTok = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.5 3 2.5 5 5.5 5.5" />
  </svg>
);
export const Instagram = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
  </svg>
);
export const YouTube = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
  </svg>
);
export const Mail = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.5 6.5 12 13l8.5-6.5" />
  </svg>
);
export const User = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);
export const Play = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
);
export const Arrow = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const Plane = ({ width = 72, color = "#1F55A0" }: { width?: number; color?: string }) => (
  <svg width={width} height={(width * 30) / 72} viewBox="0 0 72 30" aria-hidden="true">
    <path d="M2 17 L22 15 L38 3 L44 3 L36 15 L56 14 L64 7 L69 7 L65 16 L69 25 L64 25 L56 18 L36 19 L44 29 L38 29 L22 19 L2 19 Z" fill={color} />
  </svg>
);

/** Ligne ECG qui devient vague puis avion : la signature d’Eviny */
export const Pulse = () => (
  <svg viewBox="0 0 520 70" width="100%" height="70" aria-hidden="true" style={{ maxWidth: 520, display: "block" }}>
    <path
      d="M0 40 H90 L104 40 L114 12 L126 62 L138 26 L148 40 H196 C220 40 226 22 250 22 C274 22 280 58 304 58 C328 58 334 22 358 22 C382 22 388 40 412 40 H440"
      fill="none" stroke="#2BB3C0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
    />
    <g transform="translate(446 28) scale(0.36)">
      <path d="M2 17 L22 15 L38 3 L44 3 L36 15 L56 14 L64 7 L69 7 L65 16 L69 25 L64 25 L56 18 L36 19 L44 29 L38 29 L22 19 L2 19 Z" fill="#1F55A0" />
    </g>
  </svg>
);

/** Petite ligne ECG pour les visuels « santé » */
export const Ecg = ({ width = "70%" }: { width?: string }) => (
  <svg viewBox="0 0 200 60" width={width} aria-hidden="true">
    <path d="M0 30 H60 L70 30 L78 8 L88 52 L98 18 L106 30 H200" fill="none" stroke="#127C86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
