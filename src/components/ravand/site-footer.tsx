export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src="/images/logo.png" alt="نشان روند" width={40} height={40} />
          <div>
            <strong>RAVAND</strong>
            <span>معماری و سازه · تبریز، ایران</span>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="ناوبری پایین صفحه">
          <a href="#projects">پروژه‌ها</a>
          <a href="#about">درباره روند</a>
          <a href="#contact">تماس</a>
        </nav>

        <p className="site-footer__note">
          ARCHITECTURE + CIVIL — تمام حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
