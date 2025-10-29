import type { Benefit } from './data';

type BenefitCardProps = {
  benefit: Benefit;
  index: number;
};

export function BenefitCard({ benefit, index }: BenefitCardProps) {
  const accent = ['#38bdf8', '#34d399', '#f97316', '#a855f7'][index % 4];

  return (
    <article className="card" style={{ borderColor: `${accent}33`, boxShadow: `0 14px 35px ${accent}1a` }}>
      <span className="tag" style={{ color: accent, borderColor: `${accent}66`, backgroundColor: `${accent}21` }}>
        Pillar {index + 1}
      </span>
      <h3>{benefit.title}</h3>
      <p>{benefit.summary}</p>
      <p style={{ color: '#eab308', fontWeight: 600 }}>{benefit.impact}</p>
    </article>
  );
}
