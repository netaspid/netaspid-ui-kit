import { createPattern } from './patterns/Pattern'
import { GridEventRibbonView } from './patterns/views/GridEventRibbon'

export type { GridEventRibbonProps } from './patterns/views/GridEventRibbon'

/** History / The power grid. */
export const GridEventRibbon = createPattern(GridEventRibbonView)
