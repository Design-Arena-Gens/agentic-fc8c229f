export type Benefit = {
  title: string;
  summary: string;
  impact: string;
};

export type CaseStudy = {
  company: string;
  challenge: string;
  oopSolution: string;
  outcome: string;
};

export type TimelineEvent = {
  era: string;
  drivers: string;
  contribution: string;
};

export const benefits: Benefit[] = [
  {
    title: 'Models Real-World Domains',
    summary:
      'Encapsulation lets teams mirror domain concepts directly in code, turning complex requirements into cohesive modules.',
    impact:
      'Reduces the translation gap between stakeholders and engineers, lowering miscommunication and rework costs.'
  },
  {
    title: 'Promotes Sustainable Reuse',
    summary:
      'Inheritance and polymorphism create flexible extension points that evolve without rewriting existing behavior.',
    impact:
      'Teams compose new features faster by extending proven components instead of duplicating logic.'
  },
  {
    title: 'Controls Growing Complexity',
    summary:
      'Objects expose stable interfaces while hiding implementation detail, shrinking the surface area that developers must understand.',
    impact:
      'Maintainers can reason about features in isolation, preventing change shock as systems scale from thousands to millions of lines.'
  },
  {
    title: 'Enables Cross-Team Collaboration',
    summary:
      'Shared contracts expressed via interfaces allow parallel workstreams across teams and even vendors.',
    impact:
      'OOP architectures become organizational APIs, letting teams innovate independently without breaking each other.'
  }
];

export const caseStudies: CaseStudy[] = [
  {
    company: 'Airline Reservation Platform',
    challenge:
      'Legacy procedural code made it difficult to integrate mobile booking and real-time pricing without risking outages.',
    oopSolution:
      'Domain objects for itinerary, customer, and fare rules encapsulated complex validation logic, with polymorphism handling new ticket classes.',
    outcome:
      'Release cadence improved 3× and integration time for new partners dropped from months to weeks.'
  },
  {
    company: 'Autonomous Vehicle Stack',
    challenge:
      'Sensor fusion algorithms rapidly evolved, but tight coupling caused regressions when swapping out perception modules.',
    oopSolution:
      'Strategy and adapter patterns defined interchangeable sensor behaviors, isolating downstream planning from hardware volatility.',
    outcome:
      'Testing cycles shrank by 40% and the team could field-update vehicles without retraining every subsystem.'
  },
  {
    company: 'FinTech Compliance Engine',
    challenge:
      'Constant regulation changes required frequent rule updates, overwhelming the operations team.',
    oopSolution:
      'Rule objects captured jurisdictional policies while composite patterns orchestrated evaluations per transaction type.',
    outcome:
      'Compliance updates shipped in days instead of weeks, cutting regulatory fines to zero over the next fiscal year.'
  }
];

export const timeline: TimelineEvent[] = [
  {
    era: '1970s – Simula & Smalltalk',
    drivers: 'Simulations and graphical interfaces demanded code that reflected interacting entities.',
    contribution: 'Introduced objects, message passing, and encapsulation to tame complex state.'
  },
  {
    era: '1990s – Enterprise Boom',
    drivers: 'Client-server applications crossed departmental boundaries with millions of daily users.',
    contribution: 'UML and design patterns standardized OOP collaboration across large organizations.'
  },
  {
    era: '2000s – Web Scale',
    drivers: 'Service-oriented architectures and APIs needed stable contracts and reusable components.',
    contribution: 'OOP interfaces and polymorphism underpinned frameworks, middleware, and tooling.'
  },
  {
    era: 'Today – AI & Cyber-Physical Systems',
    drivers: 'Software must coordinate hardware, ML models, and cloud services under constant change.',
    contribution: 'Objects act as orchestrators, binding heterogeneous systems via predictable behaviors.'
  }
];
