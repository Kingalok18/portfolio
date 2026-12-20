// Copied from the public GitHub API on the date below. Update by hand when repositories change.
export const githubAsOf = '20 December 2026'

export interface Repo { name: string; language: string; pushed: string; about: string; stack?: string }

const url = (name: string) => `https://github.com/Kingalok18/${name}`
export const repoUrl = url

// Other projects, shown as a list below the featured ones.
export const moreProjects: Repo[] = [
  { name: 'DevForge', language: 'Java', pushed: 'Jun 2026', stack: 'Spring Boot, Kafka, Keycloak, Angular',
    about: 'Collaboration platform for open-source teams. Services publish profile, project and reputation events through Kafka, and the gateway adds circuit breakers, retries and rate limits with Resilience4j.' },
  { name: 'RAG-Storage', language: 'Java', pushed: 'Jun 2026', stack: 'Spring Cloud, PostgreSQL, Redis, OpenTelemetry',
    about: 'Storage layer for chat and retrieval apps. Encrypts prompt history with AES-256 GCM, limits request rates with Redis, and records which context was sent to the model.' },
  { name: 'Synapse-Backend', language: 'Java', pushed: 'May 2026', stack: 'Spring Boot, MySQL, MongoDB, Redis',
    about: 'API for a notes and tasks workspace. Tasks live in MySQL, free-form canvas notes in MongoDB, and sessions and rate limits in Redis. Reminders reach the browser over server-sent events.' },
  { name: 'money_manager', language: 'Java', pushed: 'Jan 2026', stack: 'Spring Boot, Spring Security, MySQL',
    about: 'Personal finance API with JWT login, email activation, income and expense tracking, and Excel export.' },
]

export const otherRepos: Repo[] = [
  { name: 'merge-mate', language: 'Java', pushed: 'Dec 2026', about: 'MergeMate, backend and dashboard' },
  { name: 'the-mergemate-demo', language: 'Java', pushed: 'Nov 2026', about: 'Sample repository that MergeMate reviews' },
  { name: 'claimgraph', language: 'Python', pushed: 'Nov 2026', about: 'ClaimGraph, pipeline and web app' },
  { name: 'Tallyline', language: 'Python', pushed: 'Nov 2026', about: 'Tallyline, pipeline and web app' },
  { name: 'DailyStride', language: 'Java', pushed: 'Jul 2026', about: 'DailyStride, six backend services' },
  { name: 'DailyStride-Frontend', language: 'JavaScript', pushed: 'Jul 2026', about: 'DailyStride, React dashboard' },
  { name: 'Synapse-Frontend', language: 'TypeScript', pushed: 'May 2026', about: 'Synapse, React client' },
  { name: 'Auth-Backend', language: 'Java', pushed: 'May 2026', about: 'Login service with JWT and OAuth' },
]

// Main language of each of the 17 public repositories.
export const languages = [
  { name: 'Java', repos: 8 },
  { name: 'JavaScript', repos: 4 },
  { name: 'Python', repos: 2 },
  { name: 'TypeScript', repos: 2 },
  { name: 'CSS', repos: 1 },
]
