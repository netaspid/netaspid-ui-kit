import { createPattern } from './patterns/Pattern'
import { DrillDownView } from './patterns/views/DrillDown'

export type { DrillDownProps } from './patterns/views/DrillDown'

/** Details of indicator. */
export const DrillDown = createPattern(DrillDownView)
