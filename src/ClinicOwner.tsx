import { createPattern } from './patterns/Pattern'
import { ClinicOwnerView } from './patterns/views/ClinicOwner'

export type { ClinicOwnerProps } from './patterns/views/ClinicOwner'

/** Assignee selection / Enrollment in the clinic. */
export const ClinicOwner = createPattern(ClinicOwnerView)
