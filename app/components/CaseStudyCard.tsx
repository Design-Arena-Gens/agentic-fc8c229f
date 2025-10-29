import type { CaseStudy } from './data';

type CaseStudyCardProps = {
  study: CaseStudy;
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <article className="card" style={{ borderColor: 'rgba(129, 140, 248, 0.35)', backgroundColor: 'rgba(30, 41, 59, 0.8)' }}>
      <span className="tag" style={{ background: 'rgba(129, 140, 248, 0.2)', borderColor: 'rgba(129, 140, 248, 0.6)', color: '#c7d2fe' }}>
        {study.company}
      </span>
      <h3>Challenge</h3>
      <p>{study.challenge}</p>
      <h3>OOP Response</h3>
      <p>{study.oopSolution}</p>
      <h3>Outcome</h3>
      <p style={{ color: '#86efac', fontWeight: 600 }}>{study.outcome}</p>
    </article>
  );
}
