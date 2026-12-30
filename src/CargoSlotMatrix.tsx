import { createPattern } from './patterns/Pattern'
import { CargoSlotMatrixView } from './patterns/views/CargoSlotMatrix'

export type { CargoSlotMatrixProps } from './patterns/views/CargoSlotMatrix'

/** Placement / Transportation. */
export const CargoSlotMatrix = createPattern(CargoSlotMatrixView)
