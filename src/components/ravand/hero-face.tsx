import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type HeroFaceProps = {
  introRevealed: boolean;
};

/**
 * Opening face: a full-screen crimson curtain with the RAVAND Construction
 * wordmark. It fades and scrolls away before the 3D construction hero pins.
 */
export function HeroFace({ introRevealed }: HeroFaceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !introRevealed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to('.face__center', {
        opacity: 0,
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

    }, section);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [introRevealed]);

  return (
    <section
      className={`face${introRevealed ? ' is-ready' : ''}`}
      id="hero-face"
      ref={sectionRef}
      aria-labelledby="face-title"
    >
      <div className="face__grid" aria-hidden="true" />
      <div className="face__ring" aria-hidden="true" />

      <div className="face__center">
        <img
          className="face__mark"
          src="/images/logo.png"
          alt=""
          width={58}
          height={58}
        />
        <h1 className="face__wordmark" id="face-title">
          RAVAND
          <span>Construction</span>
        </h1>
        <p className="face__sub">معماری و سازه · تبریز، ایران</p>
      </div>

      <div className="face__bottom">
        <span className="face__meta" dir="ltr">
          38.0800° N · 46.2919° E
        </span>
        <a className="face__cue" href="#hero">
          <span>اسکرول کنید</span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path
              d="M12 4v14m0 0 6-6m-6 6-6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <span className="face__meta" dir="ltr">
          ARCHITECTURE + CIVIL
        </span>
      </div>
    </section>
  );
}
