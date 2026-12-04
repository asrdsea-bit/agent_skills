export function ContactSection() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel">
          <div className="contact__copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              گفت‌وگو درباره پروژه
            </p>
            <h2 className="section__title" id="contact-title">
              زمین دارید؟ بیایید از پی شروع کنیم.
            </h2>
            <p className="section__lead">
              کارشناسان روند در تبریز آماده‌ی بررسی زمین، برآورد سازه و ارائه برنامه
              زمانی اجرا هستند. اولین جلسه مشاوره بدون هزینه است.
            </p>
            <div className="contact__actions">
              <a className="btn btn--solid" href="tel:+984133000000" dir="ltr">
                ۰۴۱ ۳۳۰۰ ۰۰۰۰
              </a>
              <a className="btn btn--ghost" href="mailto:studio@ravand.ir">
                studio@ravand.ir
              </a>
            </div>
          </div>

          <dl className="contact__facts">
            <div>
              <dt>دفتر مرکزی</dt>
              <dd>تبریز، خیابان ولیعصر، برج روند، طبقه ۷</dd>
            </div>
            <div>
              <dt>ساعات کاری</dt>
              <dd>شنبه تا چهارشنبه، ۹ تا ۱۸</dd>
            </div>
            <div>
              <dt>کارگاه</dt>
              <dd>شهرک صنعتی سهند، فاز ۲</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
