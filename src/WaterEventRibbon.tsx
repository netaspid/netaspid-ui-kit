import { createPattern } from './patterns/Pattern'
import { WaterEventRibbonView } from './patterns/views/WaterEventRibbon'

export type { WaterEventRibbonProps } from './patterns/views/WaterEventRibbon'

/** History / Water supply. */
export const WaterEventRibbon = createPattern(WaterEventRibbonView)
