import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroScene = lazy(() => import('./hero-scene'));

/** Scroll positions where a new construction stage begins (0–1). */
const STAGE_BREAKS = [0.2, 0.35, 0.6, 0.85];

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const fa = (value: number) =>
  String(value)
    .split('')
    .map((digit) => FA_DIGITS[Number(digit)] ?? digit)
    .join('');

type Stage = {
  label: string;
  title: string;
  cta?: boolean;
};

const STAGES: Stage[] = [
  { label: 'شرکت معماری و سازه روند', title: 'از ایده تا سازه، روندِ دقیق ساختن.' },
  { label: 'فاز ۰۲ — پی و فونداسیون', title: 'استوار از پی' },
  { label: 'فاز ۰۳ — اسکلت', title: 'طبقه به طبقه، با دقت مهندسی' },
  { label: 'فاز ۰۴ — نما', title: 'فضایی برای زندگی و صنعت' },
  { label: 'فاز ۰۵ — تحویل', title: 'ساخته‌شده با روند', cta: true },
];

const POSTER = '/images/site-frame.jpg';

type HeroConstructionProps = {
  introRevealed: boolean;
};

/**
 * Scroll-driven 3D hero: a residential building (plus its factory wing) constructs
 * itself while the hero stays pinned. The 3D scene is lazy-loaded, falls back to a
 * still image without WebGL or with reduced motion, and is driven by a single
 * ScrollTrigger whose progress is read per frame inside the canvas.
 */
export function HeroConstruction({ introRevealed }: HeroConstructionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef(0);

  const [stage, setStage] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [inView, setInView] = useState(true);

  const fallback = reduced || !webgl;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(motion.matches);
    apply();
    motion.addEventListener('change', apply);
    return () => motion.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const probe = document.createElement('canvas');
    const ok = (() => {
      try {
        return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
      } catch {
        return false;
      }
    })();
    setWebgl(ok);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Only pull in the 3D bundle once the intro has handed over the page.
  useEffect(() => {
    if (!introRevealed || fallback) return;
    const timer = window.setTimeout(() => setSceneReady(true), 200);
    return () => window.clearTimeout(timer);
  }, [introRevealed, fallback]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll → construction progress. Created after the intro so the scene starts still.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !introRevealed || fallback) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          progressRef.current = progress;
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progress})`;
          }
          const next = STAGE_BREAKS.reduce(
            (acc, boundary, index) => (progress >= boundary ? index + 1 : acc),
            0,
          );
          setStage((current) => (current === next ? current : next));
        },
      });
    }, section);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      progressRef.current = 0;
      if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
    };
  }, [introRevealed, fallback]);

  const handleSceneReady = useCallback(() => setCanvasReady(true), []);

  return (
    <section
      className={`hero${fallback ? ' hero--static' : ''}${mobile ? ' hero--compact' : ''}`}
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <div className="hero__sticky">
        <div className="hero__visual" aria-hidden={fallback ? undefined : true}>
          <img
            className="hero__poster"
            src={POSTER}
            alt="قاب بتنی در حال ساخت؛ پروژه‌ای از روند در تبریز"
          />
          {!fallback && sceneReady && (
            <div className={`hero__canvas${canvasReady ? ' is-ready' : ''}`}>
              <Suspense fallback={null}>
                <HeroScene
                  progressRef={progressRef}
                  quality={mobile ? 'low' : 'high'}
                  frameloop={inView ? 'always' : 'never'}
                  onReady={handleSceneReady}
                />
              </Suspense>
            </div>
          )}
          <div className="hero__scrim" aria-hidden="true" />
          <div className="hero__blueprint" aria-hidden="true" />
        </div>

        <div className="hero__content">
          <div className="hero__text">
            {fallback ? (
              <div className="hero__stage is-active">
                <p className="hero__eyebrow">{STAGES[0].label}</p>
                <h2 id="hero-title" className="hero__title">
                  {STAGES[0].title}
                </h2>
                <div className="hero__actions">
                  <a className="btn btn--solid" href="#projects">
                    تماشای پروژه‌ها
                  </a>
                  <a className="btn btn--ghost" href="#contact">
                    گفت‌وگو درباره پروژه
                  </a>
                </div>
              </div>
            ) : (
              STAGES.map((item, index) => {
                const active = stage === index;
                return (
                  <div
                    className={`hero__stage${active ? ' is-active' : ''}`}
                    key={item.title}
                    aria-hidden={!active}
                  >
                    <p className="hero__eyebrow">{item.label}</p>
                    {index === 0 ? (
                      <h2 id="hero-title" className="hero__title">
                        {item.title}
                      </h2>
                    ) : (
                      <h2 className="hero__title hero__title--stage">{item.title}</h2>
                    )}
                    {item.cta && (
                      <div className="hero__actions">
                        <a className="btn btn--solid" href="#projects" tabIndex={active ? 0 : -1}>
                          تماشای پروژه‌ها
                        </a>
                        <a className="btn btn--ghost" href="#contact" tabIndex={active ? 0 : -1}>
                          گفت‌وگو درباره پروژه
                        </a>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="hero__progress" aria-hidden={fallback ? true : undefined}>
          <div className="hero__progress-head">
            <span>مرحله ساخت</span>
            <span className="hero__progress-count">
              {fa(stage + 1)} <i>/</i> {fa(5)}
            </span>
          </div>
          <div
            className="hero__progress-track"
            role="progressbar"
            aria-label="پیشرفت ساخت"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={stage + 1}
          >
            <span className="hero__progress-fill" ref={barRef} />
            {STAGE_BREAKS.map((boundary) => (
              <i
                key={boundary}
                className={`hero__progress-tick${stage >= STAGE_BREAKS.indexOf(boundary) + 1 ? ' is-past' : ''}`}
                style={{ insetInlineStart: `${boundary * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div className="hero__footer">
          <div className="hero__meta">
            <span className="hero__meta-place">تبریز، ایران</span>
            <span className="hero__meta-tag">ARCHITECTURE + CIVIL</span>
          </div>
          <a className="hero__down" href="#about" aria-label="رفتن به بخش درباره روند">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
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
        </div>
      </div>
    </section>
  );
}
