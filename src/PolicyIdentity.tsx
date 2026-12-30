import { createPattern } from './patterns/Pattern'
import { PolicyIdentityView } from './patterns/views/PolicyIdentity'

export type { PolicyIdentityProps } from './patterns/views/PolicyIdentity'

/** Item details / Insurance. */
export const PolicyIdentity = createPattern(PolicyIdentityView)
