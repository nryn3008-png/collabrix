import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { geistFonts } from '@/lib/ogFont';

export const alt = 'Aman Soni — Product Designer & Developer · AI-native';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const fonts = await geistFonts([500, 600]);
  // The same mark as the tab icon
  const icon = await readFile(join(process.cwd(), 'src/app/apple-icon.png'));
  const mark = `data:image/png;base64,${icon.toString('base64')}`;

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
          fontFamily: 'Geist',
          fontWeight: 500,
        }}
      >
        <div style={{ display: 'flex', alignSelf: 'flex-start', padding: '12px 20px', borderRadius: 12, fontSize: 28, color: '#0f1c2e', background: '#e9b134', letterSpacing: 2 }}>
          PRODUCT DESIGNER &amp; DEVELOPER · AI-NATIVE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>
            I design products and build them too.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 40, fontSize: 36, color: '#43536a' }}>
            <img src={mark} width={64} height={64} alt="" style={{ marginRight: 20, borderRadius: 14 }} />
            Aman Soni
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
