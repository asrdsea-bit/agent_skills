const CERTIFICATES = [
  {
    code: 'ISO 9001',
    ltr: true,
    title: 'مدیریت کیفیت',
    lines: [
      { label: 'مرجع صدور', value: '—' },
      { label: 'سال اخذ', value: '—' },
    ],
  },
  {
    code: 'ISO 14001',
    ltr: true,
    title: 'مدیریت محیط زیست',
    lines: [
      { label: 'مرجع صدور', value: '—' },
      { label: 'سال اخذ', value: '—' },
    ],
  },
  {
    code: 'ISO 45001',
    ltr: true,
    title: 'ایمنی و بهداشت حرفه‌ای',
    lines: [
      { label: 'مرجع صدور', value: '—' },
      { label: 'سال اخذ', value: '—' },
    ],
  },
  {
    code: 'رتبه‌بندی',
    ltr: false,
    title: 'پیمانکاری ساختمان',
    lines: [
      { label: 'پایه', value: '—' },
      { label: 'مرجع صدور', value: '—' },
    ],
  },
];

export function CertificatesSection() {
  return (
    <section
      className="sec sec--certs"
      id="certificates"
      aria-labelledby="certificates-title"
    >
      <div className="container">
        <header className="sec__head">
          <span className="sec__index">۰۳</span>
          <span className="sec__kicker" id="certificates-title">
            گواهینامه‌ها و صلاحیت‌ها
          </span>
          <span className="sec__rule" aria-hidden="true" />
          <span className="sec__meta">استانداردها · رتبه‌بندی</span>
        </header>

        <div className="certs">
          {CERTIFICATES.map((cert) => (
            <article className="cert" key={cert.code}>
              <p className="cert__code">
                <span dir={cert.ltr ? 'ltr' : undefined}>{cert.code}</span>
              </p>
              <h3 className="cert__title">{cert.title}</h3>
              <dl className="cert__lines">
                {cert.lines.map((line) => (
                  <div key={line.label}>
                    <dt>{line.label}</dt>
                    <dd>{line.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
