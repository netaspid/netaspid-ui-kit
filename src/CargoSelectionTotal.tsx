import { createPattern } from './patterns/Pattern'
import { CargoSelectionTotalView } from './patterns/views/CargoSelectionTotal'

export type { CargoSelectionTotalProps } from './patterns/views/CargoSelectionTotal'

/** Selection total / Transportation. */
export const CargoSelectionTotal = createPattern(CargoSelectionTotalView)
