import { createPattern } from './patterns/Pattern'
import { DivergingBarView } from './patterns/views/DivergingBar'

export type { DivergingBarProps } from './patterns/views/DivergingBar'

/** Deviations from zero. */
export const DivergingBar = createPattern(DivergingBarView)
