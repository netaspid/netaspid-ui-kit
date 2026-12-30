import { createPattern } from './patterns/Pattern'
import { SprintIdentityView } from './patterns/views/SprintIdentity'

export type { SprintIdentityProps } from './patterns/views/SprintIdentity'

/** Item details / Team resources. */
export const SprintIdentity = createPattern(SprintIdentityView)
