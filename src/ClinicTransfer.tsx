import { createPattern } from './patterns/Pattern'
import { ClinicTransferView } from './patterns/views/ClinicTransfer'

export type { ClinicTransferProps } from './patterns/views/ClinicTransfer'

/** Ownership transfer / Enrollment in the clinic. */
export const ClinicTransfer = createPattern(ClinicTransferView)
