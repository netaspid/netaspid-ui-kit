import { createPattern } from './patterns/Pattern'
import { GridSelectionTotalView } from './patterns/views/GridSelectionTotal'

export type { GridSelectionTotalProps } from './patterns/views/GridSelectionTotal'

/** Selection total / The power grid. */
export const GridSelectionTotal = createPattern(GridSelectionTotalView)
