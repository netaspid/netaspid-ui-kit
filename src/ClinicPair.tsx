import { createPattern } from './patterns/Pattern'
import { ClinicPairView } from './patterns/views/ClinicPair'

export type { ClinicPairProps } from './patterns/views/ClinicPair'

/** Record comparison / Enrollment in the clinic. */
export const ClinicPair = createPattern(ClinicPairView)
