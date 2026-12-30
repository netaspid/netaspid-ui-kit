import { createPattern } from './patterns/Pattern'
import { RailIdentityView } from './patterns/views/RailIdentity'

export type { RailIdentityProps } from './patterns/views/RailIdentity'

/** Item details / The railway. */
export const RailIdentity = createPattern(RailIdentityView)
