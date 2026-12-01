import { ArrowUpRight, EnvelopeSimple, LinkedinLogo, Phone } from "@phosphor-icons/react/dist/ssr";
import type { PersonalInfo } from "@/types/resume";

export function ContactSection({ data }: { data: PersonalInfo }) {
  return (
    <section className="page-section contact-section" id="personal-details" aria-labelledby="contact-title">
      <div className="section-heading section-heading--light"><span className="section-heading__index">06</span><div><p className="eyebrow">Say hello</p><h2 id="contact-title">Personal details</h2></div></div>
      <div className="contact-section__body"><div><h3>Let&apos;s make something<br /><em>useful.</em></h3><p>{data.professionalTitle}{data.publicContact.showLocation ? ` · ${data.location}` : ""}</p></div><div className="contact-links">
        {data.publicContact.showEmail && <a href={`mailto:${data.email}`}><span className="contact-links__label"><EnvelopeSimple size={14} weight="regular" aria-hidden="true" />Email</span><strong>{data.email}</strong><ArrowUpRight size={16} weight="regular" aria-hidden="true" /></a>}
        {data.publicContact.showPhone && <a href={`tel:${data.phone}`}><span className="contact-links__label"><Phone size={14} weight="regular" aria-hidden="true" />Phone</span><strong>{data.phone}</strong><ArrowUpRight size={16} weight="regular" aria-hidden="true" /></a>}
        {data.publicContact.showLinkedIn && <a href={data.linkedin} target="_blank" rel="noopener noreferrer"><span className="contact-links__label"><LinkedinLogo size={14} weight="regular" aria-hidden="true" />LinkedIn</span><strong>View profile</strong><ArrowUpRight size={16} weight="regular" aria-hidden="true" /></a>}
      </div></div>
      <footer className="site-footer"><span>{data.name}</span><span>Built with clarity and care.</span></footer>
    </section>
  );
}
