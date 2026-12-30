import { createPattern } from './patterns/Pattern'
import { ClinicLookupView } from './patterns/views/ClinicLookup'

export type { ClinicLookupProps } from './patterns/views/ClinicLookup'

/** Item lookup / Enrollment in the clinic. */
export const ClinicLookup = createPattern(ClinicLookupView)
