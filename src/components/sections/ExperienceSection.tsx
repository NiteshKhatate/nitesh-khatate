import type { ExperienceItem } from "@/types/resume";

export function ExperienceSection({ data }: { data: ExperienceItem[] }) {
  return (
    <section className="page-section section-block" id="experience" aria-labelledby="experience-title">
      <div className="section-heading"><span className="section-heading__index">02</span><div><p className="eyebrow">Where I have contributed</p><h2 id="experience-title">Experience</h2></div></div>
      <div className="timeline">{data.map((item) => <article className="timeline__item" key={item.id}><div className="timeline__meta"><span>{item.startDate} — {item.endDate}</span><span>{item.location}</span></div><div className="timeline__content"><h3>{item.role}</h3><p className="timeline__company">{item.company}</p><ul className="content-list">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></article>)}</div>
    </section>
  );
}
