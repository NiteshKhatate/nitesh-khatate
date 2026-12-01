import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/types/resume";

export function ProjectsSection({ data }: { data: Project[] }) {
  return (
    <section className="page-section section-block" id="projects" aria-labelledby="projects-title">
      <div className="section-heading"><span className="section-heading__index">03</span><div><p className="eyebrow">Selected work</p><h2 id="projects-title">Projects</h2></div></div>
      <div className="project-grid">{data.map((project, index) => <article className="project-card" key={project.id}><div className="project-card__topline"><span className="project-card__number">0{index + 1}</span><ArrowUpRight className="project-card__arrow" size={20} weight="regular" aria-hidden="true" /></div><h3>{project.name}</h3><p className="project-card__description">{project.description}</p><ul className="content-list content-list--compact">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="project-card__technologies" aria-label={`${project.name} technologies`}>{project.technologies.map((technology) => <span className="tag tag--small" key={technology}>{technology}</span>)}</div></article>)}</div>
    </section>
  );
}
