import { createPattern } from './patterns/Pattern'
import { PortIdentityView } from './patterns/views/PortIdentity'

export type { PortIdentityProps } from './patterns/views/PortIdentity'

/** Item details / Maritime logistics. */
export const PortIdentity = createPattern(PortIdentityView)
