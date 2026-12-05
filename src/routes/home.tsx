import { useEffect, useState } from 'react';
import { Intro } from '../components/ravand/intro';
import { SiteHeader } from '../components/ravand/site-header';
import { HeroFace } from '../components/ravand/hero-face';
import { HeroConstruction } from '../components/ravand/hero-construction';
import { AboutSection } from '../components/ravand/about-section';
import { ProjectsSection } from '../components/ravand/projects-section';
import { CertificatesSection } from '../components/ravand/certificates-section';
import { OrgChartSection } from '../components/ravand/org-chart-section';
import { ContactSection } from '../components/ravand/contact-section';
import { SiteFooter } from '../components/ravand/site-footer';

/**
 * Home route — client rendered only (no SSR), Persian / RTL.
 * The route's meta tags live in index.html; keep them in sync when the copy changes.
 */
export function HomePage() {
  const [introRevealed, setIntroRevealed] = useState(false);

  useEffect(() => {
    document.title = 'روند | معماری و سازه — از ایده تا سازه';
  }, []);

  return (
    <>
      <Intro onDone={() => setIntroRevealed(true)} />
      <SiteHeader introRevealed={introRevealed} />
      <main id="main">
        <HeroFace introRevealed={introRevealed} />
        <HeroConstruction introRevealed={introRevealed} />
        <AboutSection />
        <ProjectsSection />
        <CertificatesSection />
        <OrgChartSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
