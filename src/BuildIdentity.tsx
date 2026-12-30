import { createPattern } from './patterns/Pattern'
import { BuildIdentityView } from './patterns/views/BuildIdentity'

export type { BuildIdentityProps } from './patterns/views/BuildIdentity'

/** Item details / Assembling systems. */
export const BuildIdentity = createPattern(BuildIdentityView)
