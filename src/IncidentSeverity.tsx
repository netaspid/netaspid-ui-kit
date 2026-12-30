import { createPattern } from './patterns/Pattern'
import { IncidentSeverityView } from './patterns/views/IncidentSeverity'

export type { IncidentSeverityProps } from './patterns/views/IncidentSeverity'

/** Criticism. */
export const IncidentSeverity = createPattern(IncidentSeverityView)
