import { useEffect, useRef, useState } from 'react';

type IntroProps = {
  onDone: () => void;
};

/**
 * Brand intro: a short crimson curtain that reveals the hero once.
 * Locks page scroll while it runs and always releases it afterwards.
 */
export function Intro({ onDone }: IntroProps) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = reduced ? 350 : 1500;
    const fade = reduced ? 120 : 700;

    document.documentElement.classList.add('is-intro');
    const revealTimer = window.setTimeout(() => {
      setLeaving(true);
      document.documentElement.classList.remove('is-intro');
      doneRef.current();
    }, hold);
    const removeTimer = window.setTimeout(() => setGone(true), hold + fade);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
      document.documentElement.classList.remove('is-intro');
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`intro${leaving ? ' is-leaving' : ''}`} aria-hidden={leaving}>
      <div className="intro__inner">
        <img className="intro__logo" src="/images/logo.png" alt="نشان روند" />
        <p className="intro__wordmark">RAVAND</p>
        <p className="intro__sub">معماری و سازه · تبریز</p>
        <span className="intro__line" aria-hidden="true">
          <i />
        </span>
      </div>
    </div>
  );
}
