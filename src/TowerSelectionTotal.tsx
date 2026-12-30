import { createPattern } from './patterns/Pattern'
import { TowerSelectionTotalView } from './patterns/views/TowerSelectionTotal'

export type { TowerSelectionTotalProps } from './patterns/views/TowerSelectionTotal'

/** Selection total / Telecom. */
export const TowerSelectionTotal = createPattern(TowerSelectionTotalView)
