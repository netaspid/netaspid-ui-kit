import { createPattern } from './patterns/Pattern'
import { StackedBarView } from './patterns/views/StackedBar'

export type { StackedBarProps } from './patterns/views/StackedBar'

/** Cumulative columns. */
export const StackedBar = createPattern(StackedBarView)
