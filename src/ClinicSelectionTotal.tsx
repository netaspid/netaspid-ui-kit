import { createPattern } from './patterns/Pattern'
import { ClinicSelectionTotalView } from './patterns/views/ClinicSelectionTotal'

export type { ClinicSelectionTotalProps } from './patterns/views/ClinicSelectionTotal'

/** Selection total / Enrollment in the clinic. */
export const ClinicSelectionTotal = createPattern(ClinicSelectionTotalView)
