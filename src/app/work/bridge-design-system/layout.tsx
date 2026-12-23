import type { Metadata } from 'next';

const title = 'Bridge Design System — Built Beyond Figma, for People and AI Agents';
const description =
  'How I built a design system in code, beyond Figma, that Bridge apps install and AI agents can ask: a component package, a public handbook and a server that checks an agent’s code.';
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
