import { createPattern } from './patterns/Pattern'
import { SalonOwnerView } from './patterns/views/SalonOwner'

export type { SalonOwnerProps } from './patterns/views/SalonOwner'

/** Assignee selection / Salons and services. */
export const SalonOwner = createPattern(SalonOwnerView)
