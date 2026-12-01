import type { SkillGroup } from "@/types/resume";

export function SkillsSection({ data }: { data: SkillGroup[] }) {
  return (
    <section className="page-section section-block" id="skills" aria-labelledby="skills-title">
      <div className="section-heading"><span className="section-heading__index">04</span><div><p className="eyebrow">The toolkit</p><h2 id="skills-title">Skills</h2></div></div>
      <div className="skills-grid">{data.map((group) => <article className="skill-group" key={group.category}><h3>{group.category}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
    </section>
  );
}
