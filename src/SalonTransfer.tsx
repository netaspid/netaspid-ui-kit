import { createPattern } from './patterns/Pattern'
import { SalonTransferView } from './patterns/views/SalonTransfer'

export type { SalonTransferProps } from './patterns/views/SalonTransfer'

/** Ownership transfer / Salons and services. */
export const SalonTransfer = createPattern(SalonTransferView)
