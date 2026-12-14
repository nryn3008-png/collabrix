import { ImageResponse } from 'next/og';

export const alt = 'Aman Soni — Product Designer & Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0a0a0a',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#888888', letterSpacing: 2 }}>
          PRODUCT DESIGNER &amp; DEVELOPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>
            I design products and build them too.
          </div>
          <div style={{ display: 'flex', marginTop: 40, fontSize: 36, color: '#b0b0b0' }}>
            Aman Soni
          </div>
        </div>
      </div>
    ),
    size
  );
}
