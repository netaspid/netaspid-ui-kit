import { createPattern } from './patterns/Pattern'
import { AgroEventRibbonView } from './patterns/views/AgroEventRibbon'

export type { AgroEventRibbonProps } from './patterns/views/AgroEventRibbon'

/** History / Greenhouses. */
export const AgroEventRibbon = createPattern(AgroEventRibbonView)
