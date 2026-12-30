import { createPattern } from './patterns/Pattern'
import { ExpenseIdentityView } from './patterns/views/ExpenseIdentity'

export type { ExpenseIdentityProps } from './patterns/views/ExpenseIdentity'

/** Item details / Advance reports. */
export const ExpenseIdentity = createPattern(ExpenseIdentityView)
