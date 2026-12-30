import { createPattern } from './patterns/Pattern'
import { SalonChecklistView } from './patterns/views/SalonChecklist'

export type { SalonChecklistProps } from './patterns/views/SalonChecklist'

/** Completeness check / Salons and services. */
export const SalonChecklist = createPattern(SalonChecklistView)
