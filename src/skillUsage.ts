import { experience, openSource, projects, skillKey, type Experience, type OpenSourceRepo, type Project } from './content.ts'
import { journeyDetails } from './journey.ts'

const ALIASES: Record<string, string[]> = {
  C: ['C', 'C/C++'],
  'C++': ['C++', 'C/C++', 'C++17'],
  Java: ['Java', 'Java 21'],
  SQL: ['SQL', 'PostgreSQL', 'PostgreSQL/TimescaleDB'],
  'LoRa / LoRaWAN': ['LoRa', 'LoRaWAN'],
  PostgreSQL: ['PostgreSQL', 'PostgreSQL/TimescaleDB'],
  TimescaleDB: ['TimescaleDB', 'PostgreSQL/TimescaleDB'],
  'Apache Kafka': ['Kafka', 'Apache Kafka'],
  Docker: ['Docker', 'Docker Compose'],
}

const EVERYWHERE = new Set(['Git'])

const norm = (s: string) => s.trim().toLowerCase()

function matches(skill: string, stack: string[]): boolean {
  const names = (ALIASES[skill] ?? [skill]).map(norm)
  return stack.some((s) => names.includes(norm(s)))
}

export interface SkillUsage {
  projects: Project[]
  places: Experience[]
  openSource: OpenSourceRepo[]
}

export function usageOf(skill: string): SkillUsage {
  if (EVERYWHERE.has(skill)) return { projects: [...projects], places: [...experience], openSource: [...openSource] }
  return {
    projects: projects.filter((p) => matches(skill, p.stack)),
    places: experience.filter((e) => matches(skill, journeyDetails[e.slug]?.stack ?? [])),
    openSource: openSource.filter((r) => matches(skill, [...r.ai.map(skillKey), ...r.stack])),
  }
}
