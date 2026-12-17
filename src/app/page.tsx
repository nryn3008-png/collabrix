import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SelectedWork from '@/components/SelectedWork';
import About from '@/components/About';
import WhatIDo from '@/components/WhatIDo';
import HowIWork from '@/components/HowIWork';
import WhoIHelp from '@/components/WhoIHelp';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <WhatIDo />
        <HowIWork />
        <About />
        <WhoIHelp />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
