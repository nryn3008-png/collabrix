import type { Metadata } from 'next';

const title = 'ihumane.ai — Human Know-How, Written for AI Agents';
const description =
  'A personal project: what experienced designers, engineers, product managers and writers know, rewritten as rules and checks an AI agent can run.';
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
