import { ImageResponse } from 'next/og';

export const alt = 'GridCalc: a browser spreadsheet with its own formula engine';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ACCENT = '#0b7a53';
const INK = '#161716';

/** The share card: the app's icon, name and formula engine in its own palette, built at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 88, background: '#ffffff', color: INK }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill={ACCENT} />
          <path d="M8 11h16M8 16h16M8 21h16M13 7v18M19 7v18" stroke="#fff" strokeWidth="1.6" opacity=".55" />
          <rect x="13" y="11" width="6" height="5" fill="#fff" />
        </svg>
        <div style={{ marginTop: 44, fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>GridCalc</div>
        <div style={{ marginTop: 12, fontSize: 40, color: '#4a4d4a' }}>A browser spreadsheet with its own formula engine</div>
        <div style={{ marginTop: 40, display: 'flex', fontSize: 30, fontFamily: 'monospace', color: ACCENT }}>
          =SUM(A1:A10) · 96 functions · 100,000 × 100 grid
        </div>
      </div>
    ),
    size,
  );
}
