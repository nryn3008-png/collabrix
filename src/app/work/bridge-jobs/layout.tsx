import type { Metadata } from 'next';

const title = 'Bridge Jobs — A Jobs Page for Venture Funds';
const description =
  'How I designed and built a job board venture funds give their portfolio companies: every company’s jobs collected automatically, a branded page per fund, and warm introductions on every job.';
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
