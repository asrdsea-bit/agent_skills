const DEPARTMENTS = [
  { name: 'فنی و مهندسی', member: 'کارشناس سازه' },
  { name: 'اجرا و کارگاه', member: 'سرپرست کارگاه' },
  { name: 'مالی و اداری', member: 'کارشناس اداری' },
];

export function OrgChartSection() {
  return (
    <section className="sec sec--org" id="organization" aria-labelledby="org-title">
      <div className="container">
        <header className="sec__head">
          <span className="sec__index">۰۴</span>
          <span className="sec__kicker" id="org-title">
            ساختار سازمانی
          </span>
          <span className="sec__rule" aria-hidden="true" />
          <span className="sec__meta">تیم روند</span>
        </header>

        <div className="org">
          <div className="org__lead">
            <p className="org__role">مدیرعامل</p>
            <h3>مهندس محمود اورندی</h3>
          </div>

          <span className="org__trunk" aria-hidden="true" />

          <div className="org__row">
            {DEPARTMENTS.map((department) => (
              <div className="org__dept" key={department.name}>
                <div className="org__card">
                  <h4>{department.name}</h4>
                  <p>نام و نام خانوادگی</p>
                  <span className="org__role">مدیر دپارتمان</span>
                </div>
                <div className="org__card org__member">
                  <h4>نام و نام خانوادگی</h4>
                  <span className="org__role">{department.member}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
