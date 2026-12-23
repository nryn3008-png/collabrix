import type { Metadata } from 'next';

const title = 'Bridge Perks Portal — Members-Only Perks for Venture Funds';
const description =
  'How I designed and built a members-only perks portal for venture funds, where people without access can still look around, and some became paying customers.';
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
