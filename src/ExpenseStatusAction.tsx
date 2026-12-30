import { createPattern } from './patterns/Pattern'
import { ExpenseStatusActionView } from './patterns/views/ExpenseStatusAction'

export type { ExpenseStatusActionProps } from './patterns/views/ExpenseStatusAction'

/** Status action / Advance reports. */
export const ExpenseStatusAction = createPattern(ExpenseStatusActionView)
