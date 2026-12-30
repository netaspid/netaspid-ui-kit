import { createPattern } from './patterns/Pattern'
import { PivotGridView } from './patterns/views/PivotGrid'

export type { PivotGridProps } from './patterns/views/PivotGrid'

/** Summary table. */
export const PivotGrid = createPattern(PivotGridView)
