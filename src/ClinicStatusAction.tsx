import { createPattern } from './patterns/Pattern'
import { ClinicStatusActionView } from './patterns/views/ClinicStatusAction'

export type { ClinicStatusActionProps } from './patterns/views/ClinicStatusAction'

/** Status action / Enrollment in the clinic. */
export const ClinicStatusAction = createPattern(ClinicStatusActionView)
