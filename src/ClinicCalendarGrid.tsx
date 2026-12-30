import { createPattern } from './patterns/Pattern'
import { ClinicCalendarGridView } from './patterns/views/ClinicCalendarGrid'

export type { ClinicCalendarGridProps } from './patterns/views/ClinicCalendarGrid'

/** Calendar / Enrollment in the clinic. */
export const ClinicCalendarGrid = createPattern(ClinicCalendarGridView)
