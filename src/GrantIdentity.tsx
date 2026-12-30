import { createPattern } from './patterns/Pattern'
import { GrantIdentityView } from './patterns/views/GrantIdentity'

export type { GrantIdentityProps } from './patterns/views/GrantIdentity'

/** Item details / Grants. */
export const GrantIdentity = createPattern(GrantIdentityView)
