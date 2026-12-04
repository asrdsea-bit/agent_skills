import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#projects', label: 'پروژه‌ها' },
  { href: '#about', label: 'درباره روند' },
  { href: '#contact', label: 'تماس' },
];

type SiteHeaderProps = {
  introRevealed: boolean;
};

export function SiteHeader({ introRevealed }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${
        introRevealed ? ' is-ready' : ''
      }`}
    >
      <a className="site-header__brand" href="#hero" aria-label="روند، بازگشت به ابتدای صفحه">
        <img src="/images/logo.png" alt="" width={34} height={34} />
        <span className="site-header__brand-text">
          <strong>RAVAND</strong>
          <em>معماری و سازه</em>
        </span>
      </a>

      <nav className="site-header__nav" aria-label="ناوبری اصلی">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="site-header__actions">
        <a className="btn btn--ghost site-header__cta" href="#contact">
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
