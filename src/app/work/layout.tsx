import type { Metadata } from 'next';

const title = 'Selected Work';
const description =
  'Case studies from products I designed and built end to end, from research to production code.';
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Aman Soni — Product Designer & Developer · AI-native' };

export const metadata: Metadata = {
  // Re-declare the template so case study pages below keep the name suffix
  title: { default: title, template: '%s — Aman Soni' },
  description,
  openGraph: { title, description, images: [image], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
