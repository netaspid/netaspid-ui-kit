import { createPattern } from './patterns/Pattern'
import { LegendView } from './patterns/views/Legend'

export type { LegendProps } from './patterns/views/Legend'

/** Legend. */
export const Legend = createPattern(LegendView)
