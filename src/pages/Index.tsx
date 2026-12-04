import { useSeoMeta } from '@unhead/react';
import { Community } from '@/components/site/Community';
import { Concept } from '@/components/site/Concept';
import { Creators } from '@/components/site/Creators';
import { Demo } from '@/components/site/Demo';
import { Footer } from '@/components/site/Footer';
import { Hero } from '@/components/site/Hero';
import { Legal } from '@/components/site/Legal';
import { Manifesto } from '@/components/site/Manifesto';
import { Nav } from '@/components/site/Nav';
import { Pillars } from '@/components/site/Pillars';
import { Problem } from '@/components/site/Problem';
import { Research } from '@/components/site/Research';

/** The whole site: one static page, navigated with in-page anchors. */
const Index = () => {
  useSeoMeta({
    title: 'Attention Sovereignty: Own your money. Own your data. Own your attention.',
    description:
      'The Attention Sovereignty Movement: an independent, early-stage research project exploring intentional digital content that respects your time.',
  });

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Pillars />
        <Manifesto />
        <Concept />
        <Demo />
        <Research />
        <Creators />
        <Community />
        <Legal />
      </main>
      <Footer />
    </>
  );
};

export default Index;
