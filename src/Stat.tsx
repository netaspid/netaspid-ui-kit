import { createPattern } from './patterns/Pattern'
import { StatView } from './patterns/views/Stat'

export type { StatProps } from './patterns/views/Stat'

/** Meaning of the metric. */
export const Stat = createPattern(StatView)
