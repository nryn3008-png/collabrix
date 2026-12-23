import type { Metadata } from 'next';

const title = 'Quantive — Watching an OKR Without Owning It';
const description =
  'In Quantive, the only way to keep up with a private or team OKR was to be added to it. How I led the design of watching: one switch, built for Adobe and shipped to every customer.';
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
