import { createPattern } from './patterns/Pattern'
import { SalonSelectionTotalView } from './patterns/views/SalonSelectionTotal'

export type { SalonSelectionTotalProps } from './patterns/views/SalonSelectionTotal'

/** Selection total / Salons and services. */
export const SalonSelectionTotal = createPattern(SalonSelectionTotalView)
