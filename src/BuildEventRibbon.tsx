import { createPattern } from './patterns/Pattern'
import { BuildEventRibbonView } from './patterns/views/BuildEventRibbon'

export type { BuildEventRibbonProps } from './patterns/views/BuildEventRibbon'

/** History / Assembling systems. */
export const BuildEventRibbon = createPattern(BuildEventRibbonView)
