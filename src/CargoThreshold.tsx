import { createPattern } from './patterns/Pattern'
import { CargoThresholdView } from './patterns/views/CargoThreshold'

export type { CargoThresholdProps } from './patterns/views/CargoThreshold'

/** Threshold check / Transportation. */
export const CargoThreshold = createPattern(CargoThresholdView)
