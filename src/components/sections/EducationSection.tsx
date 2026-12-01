import type { EducationItem } from "@/types/resume";

export function EducationSection({ data }: { data: EducationItem[] }) {
  return (
    <section className="page-section section-block" id="education" aria-labelledby="education-title">
      <div className="section-heading"><span className="section-heading__index">05</span><div><p className="eyebrow">The foundation</p><h2 id="education-title">Education</h2></div></div>
      <div className="education-grid">{data.map((item) => <article className="education-card" key={item.id}><span className="education-card__years">{item.startYear} — {item.endYear}</span><h3>{item.qualification}</h3><p>{item.institution}</p><span className="muted-text">{item.location}</span></article>)}</div>
    </section>
  );
}
