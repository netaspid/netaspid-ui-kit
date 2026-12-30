import { createPattern } from './patterns/Pattern'
import { TowerIdentityView } from './patterns/views/TowerIdentity'

export type { TowerIdentityProps } from './patterns/views/TowerIdentity'

/** Item details / Telecom. */
export const TowerIdentity = createPattern(TowerIdentityView)
