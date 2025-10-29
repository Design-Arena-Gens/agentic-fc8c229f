import { BenefitCard } from './components/BenefitCard';
import { CaseStudyCard } from './components/CaseStudyCard';
import { OpportunityMetrics } from './components/OpportunityMetrics';
import { ParadigmTimeline } from './components/ParadigmTimeline';
import { StrategicCallout } from './components/StrategicCallout';
import { benefits, caseStudies, timeline } from './components/data';

export default function Page() {
  return (
    <main>
      <header style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
        <span className="tag" style={{ alignSelf: 'center' }}>
          Object-Oriented Paradigm
        </span>
        <h1>Why Modern Systems Still Need Objects</h1>
        <p>
          Object-oriented programming is not a relic of the 90s—it is how teams survive exponential
          complexity, deliver reusable capability, and collaborate at scale. This brief dissects the
          paradigm&rsquo;s enduring necessity.
        </p>
      </header>

      <section>
        <h2>The Strategic Imperative</h2>
        <div className="grid grid-cols-2">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.title} benefit={benefit} index={index} />
          ))}
        </div>
      </section>

      <OpportunityMetrics />

      <section>
        <h2>Execution Proof Points</h2>
        <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.company} study={study} />
          ))}
        </div>
      </section>

      <ParadigmTimeline events={timeline} />

      <StrategicCallout />

      <footer className="footer">
        Crafted to clarify where OOP provides irreplaceable leverage in software strategy.
      </footer>
    </main>
  );
}
