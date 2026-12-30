import { createPattern } from './patterns/Pattern'
import { AgroIdentityView } from './patterns/views/AgroIdentity'

export type { AgroIdentityProps } from './patterns/views/AgroIdentity'

/** Item details / Greenhouses. */
export const AgroIdentity = createPattern(AgroIdentityView)
