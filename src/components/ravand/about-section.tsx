const STATS = [
  { value: '۱۸', label: 'سال تجربه اجرا' },
  { value: '۹۶', label: 'پروژه تحویل‌شده' },
  { value: '۲۴۰', label: 'هزار مترمربع ساخت' },
  { value: '۵۲', label: 'مهندس و همکار' },
];

export function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            درباره روند
          </p>
          <h2 className="section__title" id="about-title">
            معماری که از زمین، مصالح و اقلیم تبریز شروع می‌شود.
          </h2>
          <p className="section__lead">
            روند از سال ۱۳۸۵ در تبریز، مسیر ساختن را از نقشه تا تحویل کلید در یک تیم
            نگه می‌دارد: سازه، معماری و اجرا زیر یک سقف. هر پروژه با شناخت خاک و اقلیم
            آغاز می‌شود و با جزئیاتی تمام می‌شود که سال‌ها بعد هم سرپا می‌مانند.
          </p>
          <ul className="about__points">
            <li>طراحی سازه و معماری به‌صورت یکپارچه</li>
            <li>کنترل کیفیت بتن و آرماتور در هر مرحله</li>
            <li>مصالح بومی؛ آجر، بتن نمایان و سنگ تراورتن</li>
          </ul>
          <a className="btn btn--solid" href="#projects">
            دیدن پروژه‌ها
          </a>
        </div>

        <figure className="about__figure">
          <img
            src="/images/site-aerial.jpg"
            alt="کارگاه ساختمانی روند؛ قاب بتنی، سیلوهای سیمان و آرماتور"
            loading="lazy"
          />
          <figcaption>
            <span>کارگاه پروژه آرارات</span>
            <span>تبریز، ۱۴۰۳</span>
          </figcaption>
        </figure>
      </div>

      <div className="container">
        <dl className="stats">
          {STATS.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
