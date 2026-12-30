import { createPattern } from './patterns/Pattern'
import { DumbbellView } from './patterns/views/Dumbbell'

export type { DumbbellProps } from './patterns/views/Dumbbell'

/** Comparison of two periods. */
export const Dumbbell = createPattern(DumbbellView)
