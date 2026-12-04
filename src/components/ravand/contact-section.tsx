const FACTS = [
  {
    label: 'دفتر مرکزی',
    value: 'تبریز، خیابان شهید بهشتی (منصور)، خیابان شهید مدرس، پلاک ۶',
  },
  { label: 'ساعات کاری', value: 'شنبه تا چهارشنبه، ۹ تا ۱۸' },
  { label: 'حوزه فعالیت', value: 'تبریز، سهند، منطقه آزاد ارس و تهران' },
];

export function ContactSection() {
  return (
    <section className="sec sec--contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="sec__head">
          <span className="sec__index">۰۵</span>
          <span className="sec__kicker">تماس با روند</span>
          <span className="sec__rule" aria-hidden="true" />
          <span className="sec__meta">تبریز، ایران</span>
        </header>

        <div className="contact">
          <div>
            <h2 className="display" id="contact-title">
              زمین دارید؟ بیایید از پی شروع کنیم.
            </h2>
            <p className="lede">
              کارشناسان روند در تبریز آماده‌ی بررسی زمین، برآورد سازه و ارائه برنامه
              زمانی اجرا هستند. اولین جلسه مشاوره بدون هزینه است.
            </p>
            <a className="contact__phone" href="tel:+984135239229" dir="ltr">
              +98 41 3523 9229
            </a>
          </div>

          <dl className="contact__facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
