import { createPattern } from './patterns/Pattern'
import { PrintIdentityView } from './patterns/views/PrintIdentity'

export type { PrintIdentityProps } from './patterns/views/PrintIdentity'

/** Item details / Printing. */
export const PrintIdentity = createPattern(PrintIdentityView)
