import { ImageResponse } from 'next/og';
import { geistFonts } from '@/lib/ogFont';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

// The "AS" mark: a white A and a mustard S on a navy tile, like the site's icons
export default async function Icon() {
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
          borderRadius: 14,
          fontFamily: 'Geist',
          fontWeight: 700,
          fontSize: 40,
          letterSpacing: -2,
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
