import { ImageResponse } from 'next/og';
import { geistFonts } from '@/lib/ogFont';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// Home-screen icon: the same "AS" mark, full bleed because the phone rounds the corners
export default async function AppleIcon() {
  const fonts = await geistFonts([700]);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f1c2e',
          borderRadius: 0,
          fontFamily: 'Geist',
          fontWeight: 700,
          fontSize: 108,
          letterSpacing: -5,
          lineHeight: 1,
        }}
      >
        <div style={{ display: 'flex', color: '#ffffff' }}>A</div>
        <div style={{ display: 'flex', color: '#e9b134' }}>S</div>
      </div>
    ),
    { ...size, fonts }
  );
}
