import { ImageResponse } from 'next/og';

export const alt = 'Aman Soni — Product Designer & Developer · AI-native';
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
          background: '#eaf3fa',
          color: '#0f1c2e',
        }}
      >
        <div style={{ display: 'flex', alignSelf: 'flex-start', padding: '12px 20px', borderRadius: 12, fontSize: 28, color: '#0f1c2e', background: '#e9b134', letterSpacing: 2 }}>
          PRODUCT DESIGNER &amp; DEVELOPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>
            I design products and build them too.
          </div>
          <div style={{ display: 'flex', marginTop: 40, fontSize: 36, color: '#43536a' }}>
            Aman Soni
          </div>
        </div>
      </div>
    ),
    size
  );
}
