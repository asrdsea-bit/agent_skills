export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <p className="site-footer__wordmark">RAVAND</p>
            <p className="site-footer__tagline">
              معماری و سازه · تبریز، ایران — از ایده تا سازه.
            </p>
          </div>

          <div>
            <h4>ناوبری</h4>
            <nav className="site-footer__nav" aria-label="ناوبری پایین صفحه">
              <a href="#about">درباره روند</a>
              <a href="#projects">پروژه‌ها</a>
              <a href="#certificates">گواهینامه‌ها</a>
              <a href="#organization">سازمان</a>
              <a href="#contact">تماس</a>
            </nav>
          </div>

          <div>
            <h4>تماس</h4>
            <a className="site-footer__phone" href="tel:+984135239229" dir="ltr">
              +98 41 3523 9229
            </a>
            <p className="site-footer__address">
              تبریز، خیابان شهید بهشتی (منصور)، خیابان شهید مدرس، پلاک ۶
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© ۱۴۰۴ شرکت معماری و سازه روند — تمام حقوق محفوظ است.</span>
          <span>ARCHITECTURE + CIVIL</span>
        </div>
      </div>
    </footer>
  );
}
