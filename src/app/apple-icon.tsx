import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** icon.svg at the size iOS asks for, on a full square (iOS rounds the corners itself). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 32 32">
        <rect width="32" height="32" fill="#0b7a53" />
        <path d="M8 11h16M8 16h16M8 21h16M13 7v18M19 7v18" stroke="#fff" strokeWidth="1.6" opacity=".55" />
        <rect x="13" y="11" width="6" height="5" fill="#fff" />
      </svg>
    ),
    size,
  );
}
