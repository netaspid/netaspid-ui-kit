import { createPattern } from './patterns/Pattern'
import { DesignIdentityView } from './patterns/views/DesignIdentity'

export type { DesignIdentityProps } from './patterns/views/DesignIdentity'

/** Item details / Designing. */
export const DesignIdentity = createPattern(DesignIdentityView)
