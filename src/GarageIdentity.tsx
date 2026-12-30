import { createPattern } from './patterns/Pattern'
import { GarageIdentityView } from './patterns/views/GarageIdentity'

export type { GarageIdentityProps } from './patterns/views/GarageIdentity'

/** Item details / Autoservice. */
export const GarageIdentity = createPattern(GarageIdentityView)
