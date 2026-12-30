import { createPattern } from './patterns/Pattern'
import { ExpenseProjectionView } from './patterns/views/ExpenseProjection'

export type { ExpenseProjectionProps } from './patterns/views/ExpenseProjection'

/** Period forecast / Advance reports. */
export const ExpenseProjection = createPattern(ExpenseProjectionView)
