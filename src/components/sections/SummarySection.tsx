import type { ResumeSummary } from "@/types/resume";

export function SummarySection({ data }: { data: ResumeSummary }) {
  return (
    <section className="page-section section-block" id="summary" aria-labelledby="summary-title">
      <div className="section-heading"><span className="section-heading__index">01</span><div><p className="eyebrow">The short version</p><h2 id="summary-title">Summary</h2></div></div>
      <div className="summary-layout"><p className="summary-layout__description">{data.description}</p><div className="competencies"><p className="eyebrow">Core competencies</p><div className="tag-list">{data.coreCompetencies.map((competency) => <span className="tag" key={competency}>{competency}</span>)}</div></div></div>
    </section>
  );
}
