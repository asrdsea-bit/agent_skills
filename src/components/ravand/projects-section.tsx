const PROJECTS = [
  {
    title: 'برج مسکونی آرارات',
    meta: 'مسکونی · ۱۸ طبقه · تبریز، ولیعصر',
    image: '/images/sunset.jpg',
    alt: 'برج مسکونی آرارات در نور غروب',
  },
  {
    title: 'مجتمع صنعتی سهند',
    meta: 'صنعتی · ۱۲٬۰۰۰ مترمربع · شهرک صنعتی',
    image: '/images/site-frame.jpg',
    alt: 'قاب بتنی مجتمع صنعتی سهند همراه با جرثقیل برجی',
  },
  {
    title: 'اقامتگاه باغ‌شهر',
    meta: 'مسکونی · ۶ واحد · باغمیشه',
    image: '/images/rebar.jpg',
    alt: 'شبکه آرماتوربندی فونداسیون پروژه باغ‌شهر',
  },
];

export function ProjectsSection() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              پروژه‌های منتخب
            </p>
            <h2 className="section__title" id="projects-title">
              سازه‌هایی که ایستاده‌اند.
            </h2>
          </div>
          <p className="section__lead section__lead--aside">
            از برج‌های مسکونی تا سالن‌های صنعتی؛ هر پروژه با همان دقتی اجرا شده که در
            نقشه‌اش کشیده شده است.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-card__media">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="project-card__index">{`۰${index + 1}`}</span>
              </div>
              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
