import type { Metadata } from 'next';

const title = 'Bridge Perks Portal — Vendor Perks for VC-Backed Startups';
const description =
  'How I designed and built a domain-gated perks marketplace with 400+ offers across 100+ vendors, tiered access control and admin analytics.';
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Aman Soni — Product Designer & Developer' };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [image], type: 'article' },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
