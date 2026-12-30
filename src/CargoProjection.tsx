import { createPattern } from './patterns/Pattern'
import { CargoProjectionView } from './patterns/views/CargoProjection'

export type { CargoProjectionProps } from './patterns/views/CargoProjection'

/** Period forecast / Transportation. */
export const CargoProjection = createPattern(CargoProjectionView)
