import { createPattern } from './patterns/Pattern'
import { SortStackView } from './patterns/views/SortStack'

export type { SortStackProps } from './patterns/views/SortStack'

/** Sorting by level. */
export const SortStack = createPattern(SortStackView)
