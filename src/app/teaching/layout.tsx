import type { Metadata } from 'next';

const title = 'Teaching — UX Design Courses';
const description =
  'The UX design courses I teach to second-year students at Sri Aurobindo Institute of Technology: what each one covers and what students take away.';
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
