import { createPattern } from './patterns/Pattern'
import { SalonIdentityView } from './patterns/views/SalonIdentity'

export type { SalonIdentityProps } from './patterns/views/SalonIdentity'

/** Item details / Salons and services. */
export const SalonIdentity = createPattern(SalonIdentityView)
