import { createPattern } from './patterns/Pattern'
import { ClinicIdentityView } from './patterns/views/ClinicIdentity'

export type { ClinicIdentityProps } from './patterns/views/ClinicIdentity'

/** Item details / Enrollment in the clinic. */
export const ClinicIdentity = createPattern(ClinicIdentityView)
