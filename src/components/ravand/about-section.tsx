const FACTS = [
  { label: 'تأسیس', value: '۱۳۸۵' },
  { label: 'دفتر مرکزی', value: 'تبریز، خیابان شهید بهشتی' },
  { label: 'حوزه‌ها', value: 'مسکونی، تجاری، صنعتی، زیرساخت' },
  { label: 'مدیریت', value: 'مهندس محمود اورندی' },
];

const PRINCIPLES = [
  {
    title: 'طراحی یکپارچه',
    text: 'سازه، معماری و اجرا در یک تیم؛ بدون واسطه میان نقشه و کارگاه.',
  },
  {
    title: 'کنترل کیفیت',
    text: 'بتن، آرماتور و اجرا در هر مرحله بازرسی و ثبت می‌شود.',
  },
  {
    title: 'مصالح بومی',
    text: 'آجر، بتن نمایان و سنگ تراورتن؛ هم‌ساز با اقلیم آذربایجان.',
  },
];

const FIGURES = [
  { label: 'سال تأسیس', value: '۱۳۸۵' },
  { label: 'سال تجربه اجرا', value: '۱۹' },
  { label: 'پروژه شاخص', value: '۱۰+' },
  { label: 'مترمربع ساخت', value: '—' },
];

export function AboutSection() {
  return (
    <section className="sec sec--about" id="about" aria-labelledby="about-title">
      <div className="container">
        <header className="sec__head">
          <span className="sec__index">۰۱</span>
          <span className="sec__kicker">درباره روند</span>
          <span className="sec__rule" aria-hidden="true" />
          <span className="sec__meta">تبریز · از ۱۳۸۵</span>
        </header>

        <div className="about">
          <div>
            <h2 className="display" id="about-title">
              معماری که از زمین، مصالح و اقلیم تبریز شروع می‌شود.
            </h2>
            <p className="lede">
              روند از سال ۱۳۸۵ در تبریز، مسیر ساختن را از نقشه تا تحویل کلید در یک تیم
              نگه می‌دارد: سازه، معماری و اجرا زیر یک سقف. هر پروژه با شناخت خاک و اقلیم
              آغاز می‌شود و با جزئیاتی تمام می‌شود که سال‌ها بعد هم سرپا می‌مانند.
            </p>
            <a className="link-arrow" href="#projects">
              پروژه‌های روند
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                  d="M20 12H4m0 0 6-6m-6 6 6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <dl className="about__facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <figure className="about__band">
        <img
          src="/images/site-aerial.jpg"
          alt="کارگاه ساختمانی روند؛ قاب بتنی، سیلوهای سیمان و آرماتور"
          loading="lazy"
        />
        <div className="container about__band-caption">
          <span>کارگاه پروژه روند — قاب بتنی و آرماتوربندی</span>
          <span>تبریز</span>
        </div>
      </figure>

      <div className="container">
        <ol className="about__principles">
          {PRINCIPLES.map((item, index) => (
            <li key={item.title}>
              <span className="about__num">{`۰${index + 1}`}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <dl className="figures">
          {FIGURES.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.label}</dt>
              <dd>{figure.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
