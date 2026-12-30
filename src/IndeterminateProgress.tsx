import { createPattern } from './patterns/Pattern'
import { IndeterminateProgressView } from './patterns/views/IndeterminateProgress'

export type { IndeterminateProgressProps } from './patterns/views/IndeterminateProgress'

/** Indefinite duration. */
export const IndeterminateProgress = createPattern(IndeterminateProgressView)
