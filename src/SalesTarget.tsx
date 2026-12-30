import { createPattern } from './patterns/Pattern'
import { SalesTargetView } from './patterns/views/SalesTarget'

export type { SalesTargetProps } from './patterns/views/SalesTarget'

/** Sales quota. */
export const SalesTarget = createPattern(SalesTargetView)
