import type { PersonalInfo } from "@/types/resume";

export function ContactSection({ data }: { data: PersonalInfo }) {
  return (
    <section className="page-section contact-section" id="personal-details" aria-labelledby="contact-title">
      <div className="section-heading section-heading--light"><span className="section-heading__index">06</span><div><p className="eyebrow">Say hello</p><h2 id="contact-title">Personal details</h2></div></div>
      <div className="contact-section__body"><div><h3>Let&apos;s make something<br /><em>useful.</em></h3><p>{data.professionalTitle}{data.publicContact.showLocation ? ` · ${data.location}` : ""}</p></div><div className="contact-links">
        {data.publicContact.showEmail && <a href={`mailto:${data.email}`}><span>Email</span><strong>{data.email}</strong><span aria-hidden="true">↗</span></a>}
        {data.publicContact.showPhone && <a href={`tel:${data.phone}`}><span>Phone</span><strong>{data.phone}</strong><span aria-hidden="true">↗</span></a>}
        {data.publicContact.showLinkedIn && <a href={data.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>View profile</strong><span aria-hidden="true">↗</span></a>}
      </div></div>
      <footer className="site-footer"><span>{data.name}</span><span>Built with clarity and care.</span></footer>
    </section>
  );
}
