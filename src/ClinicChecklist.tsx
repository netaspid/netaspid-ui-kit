import { createPattern } from './patterns/Pattern'
import { ClinicChecklistView } from './patterns/views/ClinicChecklist'

export type { ClinicChecklistProps } from './patterns/views/ClinicChecklist'

/** Completeness check / Enrollment in the clinic. */
export const ClinicChecklist = createPattern(ClinicChecklistView)
