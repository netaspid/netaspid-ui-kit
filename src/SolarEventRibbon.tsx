import { createPattern } from './patterns/Pattern'
import { SolarEventRibbonView } from './patterns/views/SolarEventRibbon'

export type { SolarEventRibbonProps } from './patterns/views/SolarEventRibbon'

/** History / Solar power. */
export const SolarEventRibbon = createPattern(SolarEventRibbonView)
