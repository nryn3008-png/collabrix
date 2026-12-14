import type { Metadata } from 'next';

const title = 'Bridge Jobs — VC-Powered Talent Platform';
const description =
  'How I designed and shipped a job aggregation platform for venture capital networks: 13 ATS integrations, 120+ portfolio companies, 4 user roles.';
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
