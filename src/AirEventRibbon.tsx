import { createPattern } from './patterns/Pattern'
import { AirEventRibbonView } from './patterns/views/AirEventRibbon'

export type { AirEventRibbonProps } from './patterns/views/AirEventRibbon'

/** History / Air quality. */
export const AirEventRibbon = createPattern(AirEventRibbonView)
