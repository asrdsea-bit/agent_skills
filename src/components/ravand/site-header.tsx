import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#about', label: 'درباره روند', index: '۰۱' },
  { href: '#projects', label: 'پروژه‌ها', index: '۰۲' },
  { href: '#certificates', label: 'گواهینامه‌ها', index: '۰۳' },
  { href: '#organization', label: 'سازمان', index: '۰۴' },
  { href: '#contact', label: 'تماس', index: '۰۵' },
];

type SiteHeaderProps = {
  introRevealed: boolean;
};

export function SiteHeader({ introRevealed }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [onFace, setOnFace] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    const face = document.getElementById('hero-face');
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      setPastHero(hero ? hero.getBoundingClientRect().bottom <= 80 : false);
      setOnFace(face ? face.getBoundingClientRect().bottom > 80 : false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${
        onFace ? ' is-on-face' : ''
      }${pastHero ? ' is-past-hero' : ''}${introRevealed ? ' is-ready' : ''}`}
    >
      <a className="site-header__brand" href="#hero-face" aria-label="روند، بازگشت به ابتدای صفحه">
        <img src="/images/logo.png" alt="" width={34} height={34} />
        <span className="site-header__brand-text">
          <strong>RAVAND</strong>
          <em>معماری و سازه</em>
        </span>
      </a>

      <nav className="site-header__nav" aria-label="ناوبری اصلی">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            <i aria-hidden="true">{link.index}</i>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="site-header__actions">
        <a className="btn btn--line site-header__cta" href="#contact">
          شروع گفت‌وگو
        </a>
        <button
          type="button"
          className="site-header__menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label="منو"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="site-header__drawer" id="site-menu">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              <i aria-hidden="true">{link.index}</i>
              {link.label}
            </a>
          ))}
          <a className="btn btn--solid" href="#contact" onClick={() => setMenuOpen(false)}>
            گفت‌وگو درباره پروژه
          </a>
        </div>
      )}
    </header>
  );
}
