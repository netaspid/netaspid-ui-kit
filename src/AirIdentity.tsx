import { createPattern } from './patterns/Pattern'
import { AirIdentityView } from './patterns/views/AirIdentity'

export type { AirIdentityProps } from './patterns/views/AirIdentity'

/** Item details / Air quality. */
export const AirIdentity = createPattern(AirIdentityView)
