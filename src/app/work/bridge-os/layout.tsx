import type { Metadata } from 'next';

const title = 'Bridge OS — Replacing Bridge’s Core Product';
const description =
  'How I designed and built Bridge OS, the replacement for Bridge’s core product: the old app split into mini apps, with one front door and new logic underneath.';
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Aman Soni — Product Designer & Developer · AI-native' };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [image], type: 'article' },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
