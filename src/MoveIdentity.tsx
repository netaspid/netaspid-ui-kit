import { createPattern } from './patterns/Pattern'
import { MoveIdentityView } from './patterns/views/MoveIdentity'

export type { MoveIdentityProps } from './patterns/views/MoveIdentity'

/** Item details / Relocations. */
export const MoveIdentity = createPattern(MoveIdentityView)
