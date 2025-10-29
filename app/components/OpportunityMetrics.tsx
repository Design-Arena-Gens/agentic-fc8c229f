const metrics = [
  {
    label: 'Average reduction in maintenance cost after adopting OOP modularization (Forrester 2023)',
    value: '28%'
  },
  {
    label: 'Increase in feature velocity when inheriting extensible product lines (Gartner 2022)',
    value: '3.4×'
  },
  {
    label: 'Decrease in defect density with encapsulated domain services (IEEE TSE meta-study)',
    value: '19%'
  }
];

export function OpportunityMetrics() {
  return (
    <section>
      <h2>Quantifying The Need</h2>
      <div className="grid grid-cols-2" style={{ gap: '1.25rem' }}>
        {metrics.map((metric) => (
          <div key={metric.label} className="card" style={{ textAlign: 'center' }}>
            <div className="metric">{metric.value}</div>
            <div className="metric-label">{metric.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
