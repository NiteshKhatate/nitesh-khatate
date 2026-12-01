import type { PersonalInfo, ResumeSummary } from "@/types/resume";

export function HomeSection({ personal, summary }: { personal: PersonalInfo; summary: ResumeSummary }) {
  return (
    <section className="hero-section page-section" id="home" aria-labelledby="home-title">
      <div className="hero-section__intro">
        <p className="eyebrow eyebrow--accent">{personal.professionalTitle} · {personal.location}</p>
        <h1 id="home-title">Building digital products<br /><span>with intent.</span></h1>
        <p className="hero-section__lede">{summary.description}</p>
        <div className="hero-section__actions">
          {personal.publicContact.showEmail && <a className="button button--primary" href={`mailto:${personal.email}`}>Start a conversation <span aria-hidden="true">↗</span></a>}
          <a className="button button--quiet" href="#projects">View selected work <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-section__aside" aria-label="Professional snapshot">
        <div className="hero-section__stamp">NK</div>
        <div className="hero-section__aside-copy"><span className="eyebrow">Currently</span><strong>{personal.professionalTitle}</strong>{personal.publicContact.showLocation && <span>{personal.location}</span>}</div>
        <div className="hero-section__scroll-note"><span /> Scroll to explore</div>
      </div>
    </section>
  );
}
