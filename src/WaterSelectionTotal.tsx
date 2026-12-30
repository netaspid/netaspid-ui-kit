import { createPattern } from './patterns/Pattern'
import { WaterSelectionTotalView } from './patterns/views/WaterSelectionTotal'

export type { WaterSelectionTotalProps } from './patterns/views/WaterSelectionTotal'

/** Selection total / Water supply. */
export const WaterSelectionTotal = createPattern(WaterSelectionTotalView)
