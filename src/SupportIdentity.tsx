import { createPattern } from './patterns/Pattern'
import { SupportIdentityView } from './patterns/views/SupportIdentity'

export type { SupportIdentityProps } from './patterns/views/SupportIdentity'

/** Item details / Support. */
export const SupportIdentity = createPattern(SupportIdentityView)
