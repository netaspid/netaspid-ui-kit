import { createPattern } from './patterns/Pattern'
import { TowerEventRibbonView } from './patterns/views/TowerEventRibbon'

export type { TowerEventRibbonProps } from './patterns/views/TowerEventRibbon'

/** History / Telecom. */
export const TowerEventRibbon = createPattern(TowerEventRibbonView)
