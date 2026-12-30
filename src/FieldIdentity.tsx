import { createPattern } from './patterns/Pattern'
import { FieldIdentityView } from './patterns/views/FieldIdentity'

export type { FieldIdentityProps } from './patterns/views/FieldIdentity'

/** Item details / On-site service. */
export const FieldIdentity = createPattern(FieldIdentityView)
