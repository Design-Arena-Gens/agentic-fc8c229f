import type { TimelineEvent } from './data';

type ParadigmTimelineProps = {
  events: TimelineEvent[];
};

export function ParadigmTimeline({ events }: ParadigmTimelineProps) {
  return (
    <section>
      <h2>How Complexity Drove OOP</h2>
      <div className="timeline">
        {events.map((event) => (
          <div key={event.era} className="timeline-item">
            <h3>{event.era}</h3>
            <p>
              <strong>Drivers:</strong> {event.drivers}
            </p>
            <p>
              <strong>Contribution:</strong> {event.contribution}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
