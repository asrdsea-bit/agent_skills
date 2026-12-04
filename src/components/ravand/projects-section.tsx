import { toFa } from '../../lib/fa';

const PROJECTS = [
  {
    title: 'برج‌های مسکونی شمس تبریز',
    meta: 'مسکونی · ۵۰۰ واحد · تبریز، ایل‌گلی',
    tag: 'مسکونی',
  },
  {
    title: 'مجتمع روند سهند',
    meta: 'مسکونی · ۳۹۰ واحد · شهر جدید سهند',
    tag: 'مسکونی',
  },
  {
    title: 'مجتمع نیاوران',
    meta: 'مسکونی · ۱۲۰ واحد · تبریز',
    tag: 'مسکونی',
  },
  {
    title: 'مجتمع مینا سعادت‌آباد',
    meta: 'مسکونی · تهران',
    tag: 'مسکونی',
  },
  {
    title: 'مجتمع تجاری عتیق',
    meta: 'تجاری · تبریز',
    tag: 'تجاری',
  },
  {
    title: 'شهرک مبلمان و لوازم خانگی تبریز',
    meta: 'تجاری · تبریز',
    tag: 'تجاری',
  },
  {
    title: 'مجتمع تجاری زند',
    meta: 'تجاری · تهران',
    tag: 'تجاری',
  },
  {
    title: 'کارخانه درب و پنجره uPVC',
    meta: 'صنعتی · شهرک صنعتی سلیمی',
    tag: 'صنعتی',
  },
  {
    title: 'تونل متروی تبریز، قطعه ۳',
    meta: 'زیرساخت · تبریز',
    tag: 'زیرساخت',
  },
  {
    title: 'روگذر شهید فهمیده',
    meta: 'زیرساخت · تبریز',
    tag: 'زیرساخت',
  },
];

export function ProjectsSection() {
  return (
    <section className="sec sec--projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="sec__head">
          <span className="sec__index">۰۲</span>
          <span className="sec__kicker">پروژه‌های منتخب</span>
          <span className="sec__rule" aria-hidden="true" />
          <span className="sec__meta">تبریز · سهند · ارس · تهران</span>
        </header>

        <div className="projects__layout">
          <div className="projects__aside">
            <h2 className="display display--sm" id="projects-title">
              سازه‌هایی که ایستاده‌اند.
            </h2>
            <p className="lede">
              از برج‌های مسکونی و مجموعه‌های تجاری تا کارخانه و تونل مترو؛ هر پروژه با
              همان دقتی اجرا شده که در نقشه‌اش کشیده شده است.
            </p>

            <figure className="projects__figure">
              <img
                src="/images/sunset.jpg"
                alt="برج مسکونی روند در نور غروب"
                loading="lazy"
              />
              <figcaption>پروژه مسکونی روند · تبریز</figcaption>
            </figure>
          </div>

          <ol className="ledger">
            {PROJECTS.map((project, index) => (
              <li className="ledger__row" key={project.title}>
                <span className="ledger__index">{toFa(index + 1)}</span>
                <div className="ledger__body">
                  <h3>{project.title}</h3>
                  <p>{project.meta}</p>
                </div>
                <span className="ledger__tag">{project.tag}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
