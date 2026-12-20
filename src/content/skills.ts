export type SkillCategory = 'core' | 'architecture' | 'practice' | 'workflow' | 'platform' | 'tech'

/** `core` is the centre of the web: it opens a card, but you cannot filter on it. */
export type FilterableSkillCategory = Exclude<SkillCategory, 'core'>
export type SkillCategoryFilter = 'all' | FilterableSkillCategory

export type Skill = {
  label: string
  category: SkillCategory
  categoryLabel: string
  description: string
}

export type SkillRelation = {
  from: string
  to: string
}

export const featuredSkill = 'engineering'

/** The one place where category names are written down. */
const categoryLabels: Record<SkillCategory, string> = {
  core: 'Core',
  architecture: 'Architecture',
  practice: 'Practice',
  workflow: 'Way of working',
  platform: 'Platform & operations',
  tech: 'Technology',
}

type SkillDefinition = Omit<Skill, 'categoryLabel'>

const definitions = {
  engineering: {
    label: 'Software Engineering',
    category: 'core',
    description: 'To me, engineering is building software that stays easy to change. Architecture shapes it, practices protect it, and the way a team works keeps it moving.',
  },

  // Architecture
  ddd: {
    label: 'Domain-Driven Design',
    category: 'architecture',
    description: 'I model the code around the business domain. Developers and domain experts share one ubiquitous language, used in conversation and in the code itself, so what the code says is what the business means. Bounded contexts keep each model small enough to reason about.',
  },
  hexagonal: {
    label: 'Hexagonal Architecture',
    category: 'architecture',
    description: 'I keep the domain free of external dependencies and talk to the outside world through ports and adapters. That keeps coupling loose: I can test the business rules without a database or web server, and swap infrastructure without touching the core.',
  },
  'event-sourcing': {
    label: 'Event Sourcing',
    category: 'architecture',
    description: 'I store what happened as a sequence of events instead of overwriting state. That gives a full history and lets me rebuild the current state at any moment.',
  },
  'event-driven': {
    label: 'Event-Driven Architecture',
    category: 'architecture',
    description: 'I let services react to events instead of calling each other directly, which keeps them loosely coupled and easier to change on their own.',
  },

  // Practice
  tdd: {
    label: 'Test-Driven Development',
    category: 'practice',
    description: 'I work in red, green, refactor sequence: write a failing test, make it pass with the simplest code, then clean up. The tests guard against regressions, and they are my documentation: they show how the code is meant to behave.',
  },
  solid: {
    label: 'SOLID Principles',
    category: 'practice',
    description: 'SOLID is my toolbox for keeping coupling low. When a class becomes hard to change, I check the five principles to find out why and fix the cause.',
  },
  refactoring: {
    label: 'Refactoring',
    category: 'practice',
    description: 'I improve structure in small, safe steps while the tests stay green, so the clean, maintainable and easy to read.',
  },

  // Way of working
  xp: {
    label: 'Extreme Programming',
    category: 'workflow',
    description: 'XP is the way of working I identify with most: small steps, constant feedback and a team that owns the code together.',
  },
  ensemble: {
    label: 'Ensemble Programming',
    category: 'workflow',
    description: 'In ensemble programming the whole team works on one problem at one keyboard. It sounds slower, but in my experience the speed doesn’t suffer, and everyone shares the knowledge and the decisions.',
  },
  feedback: {
    label: 'Fast Feedback',
    category: 'workflow',
    description: 'I shorten feedback loops wherever I can. Tests, CI/CD and working together in the ensemble tell me within minutes, not days, whether I’m heading in the right direction.',
  },
  ci: {
    label: 'CI/CD',
    category: 'workflow',
    description: 'I integrate into the main branch continuously. A CI/CD pipeline checks every change automatically, so integration problems show up within minutes instead of weeks.',
  },

  // Platform and operations
  observability: {
    label: 'Observability',
    category: 'platform',
    description: 'I want to see what software does in production through metrics, logs and traces, so I find problems before users do.',
  },
  docker: {
    label: 'Docker',
    category: 'platform',
    description: 'I package services in containers so they run the same on my machine, in CI and in production.',
  },
  kubernetes: {
    label: 'Kubernetes',
    category: 'platform',
    description: 'I run those containers on Kubernetes, which schedules, scales and restarts them for me.',
  },
  grafana: {
    label: 'Grafana',
    category: 'platform',
    description: 'I use Grafana to turn metrics, logs and traces into dashboards and alerts the team can act on.',
  },

  // Technology
  kotlin: {
    label: 'Kotlin',
    category: 'tech',
    description: 'Kotlin is a modern JVM language that interoperates fully with Java, and I use it for backend work. Null safety and immutable data classes keep domain code short and hard to misuse.',
  },
  spring: {
    label: 'Spring Framework',
    category: 'tech',
    description: 'Spring is the standard framework for Java applications. I use it for dependency injection and the rest of what it offers, like web access, while keeping the domain free of framework code.',
  },
  typescript: {
    label: 'TypeScript',
    category: 'tech',
    description: 'I use TypeScript for front-ends like this portfolio.',
  },
  postgresql: {
    label: 'PostgreSQL',
    category: 'tech',
    description: 'My database of choice!',
  },
  rabbitmq: {
    label: 'RabbitMQ',
    category: 'tech',
    description: 'I use RabbitMQ as a message broker to publish and consume my events, allowing my services to stay decoupled.',
  },
} satisfies Record<string, SkillDefinition>

type SkillKey = keyof typeof definitions

export const skills: Record<string, Skill> = Object.fromEntries(
  Object.entries(definitions).map(([key, definition]) => [
    key,
    { ...definition, categoryLabel: categoryLabels[definition.category] },
  ]),
)

/** Typed on purpose: a typo in a skill key is a compile error instead of a silently missing line. */
const link = (from: SkillKey, to: SkillKey): SkillRelation => ({ from, to })

export const relations: SkillRelation[] = [
  // The core fans out to the main disciplines
  link('engineering', 'ddd'),
  link('engineering', 'hexagonal'),
  link('engineering', 'tdd'),
  link('engineering', 'solid'),
  link('engineering', 'xp'),
  link('engineering', 'refactoring'),
  link('engineering', 'observability'),

  // Architecture and design
  link('ddd', 'event-sourcing'),
  link('ddd', 'event-driven'),
  link('event-driven', 'event-sourcing'),
  link('ddd', 'hexagonal'),
  link('solid', 'hexagonal'),
  link('solid', 'refactoring'),

  // Testing and refactoring
  link('tdd', 'refactoring'),
  link('tdd', 'feedback'),

  // Extreme Programming and the habits around it
  link('xp', 'tdd'),
  link('xp', 'refactoring'),
  link('xp', 'ensemble'),
  link('xp', 'feedback'),
  link('xp', 'ci'),
  link('ensemble', 'feedback'),
  link('ci', 'tdd'),
  link('ci', 'feedback'),

  // Platform and operations
  link('observability', 'feedback'),
  link('kubernetes', 'observability'),
  link('kubernetes', 'docker'),
  link('docker', 'ci'),
  link('grafana', 'observability'),

  // Technology
  link('spring', 'hexagonal'),
  link('kotlin', 'spring'),
  link('typescript', 'tdd'),
  link('postgresql', 'spring'),
  link('postgresql', 'event-sourcing'),
  link('rabbitmq', 'event-driven'),
  link('rabbitmq', 'spring'),
]

export const skillCategories: Record<SkillCategoryFilter, { label: string }> = {
  all: { label: 'All' },
  architecture: { label: categoryLabels.architecture },
  practice: { label: categoryLabels.practice },
  workflow: { label: categoryLabels.workflow },
  platform: { label: 'Platform' },
  tech: { label: categoryLabels.tech },
}
