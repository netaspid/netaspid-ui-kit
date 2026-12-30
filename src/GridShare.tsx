import { createPattern } from './patterns/Pattern'
import { GridShareView } from './patterns/views/GridShare'

export type { GridShareProps } from './patterns/views/GridShare'

/** Metric breakdown / The power grid. */
export const GridShare = createPattern(GridShareView)
