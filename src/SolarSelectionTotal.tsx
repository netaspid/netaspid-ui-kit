import { createPattern } from './patterns/Pattern'
import { SolarSelectionTotalView } from './patterns/views/SolarSelectionTotal'

export type { SolarSelectionTotalProps } from './patterns/views/SolarSelectionTotal'

/** Selection total / Solar power. */
export const SolarSelectionTotal = createPattern(SolarSelectionTotalView)
