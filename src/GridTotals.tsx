import { createPattern } from './patterns/Pattern'
import { GridTotalsView } from './patterns/views/GridTotals'

export type { GridTotalsProps } from './patterns/views/GridTotals'

/** Line of outcome. */
export const GridTotals = createPattern(GridTotalsView)
