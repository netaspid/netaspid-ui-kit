import { createPattern } from './patterns/Pattern'
import { CargoShareView } from './patterns/views/CargoShare'

export type { CargoShareProps } from './patterns/views/CargoShare'

/** Metric breakdown / Transportation. */
export const CargoShare = createPattern(CargoShareView)
