import { createPattern } from './patterns/Pattern'
import { ClinicChangesView } from './patterns/views/ClinicChanges'

export type { ClinicChangesProps } from './patterns/views/ClinicChanges'

/** Change preview / Enrollment in the clinic. */
export const ClinicChanges = createPattern(ClinicChangesView)
