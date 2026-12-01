import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { PersonalInfo, ResumeSummary } from "@/types/resume";

export function HomeSection({ personal, summary }: { personal: PersonalInfo; summary: ResumeSummary }) {
  return (
    <section className="hero-section page-section" id="home" aria-labelledby="home-title">
      <div className="hero-section__intro">
        <p className="eyebrow eyebrow--accent">{personal.professionalTitle} · {personal.location}</p>
        <h1 id="home-title">Building digital products<br /><span>with intent.</span></h1>
        <p className="hero-section__lede">{summary.description}</p>
        <div className="hero-section__actions">
          {personal.publicContact.showEmail && <a className="button button--primary" href={`mailto:${personal.email}`}>Start a conversation <ArrowUpRight size={17} weight="bold" aria-hidden="true" /></a>}
          <a className="button button--quiet" href="#projects">View selected work <ArrowDown size={17} weight="bold" aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-section__aside" aria-label="Professional snapshot">
        <div className="hero-section__portrait-frame">
          <Image
            className="hero-section__portrait"
            src="/nitesh.jpeg"
            alt={`${personal.name} portrait`}
            width={220}
            height={220}
            priority
          />
        </div>
        <div className="hero-section__aside-copy"><span className="eyebrow">Currently</span><strong>{personal.professionalTitle}</strong>{personal.publicContact.showLocation && <span>{personal.location}</span>}</div>
        <div className="hero-section__scroll-note"><span /> Scroll to explore</div>
      </div>
    </section>
  );
}
