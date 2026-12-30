import { createPattern } from './patterns/Pattern'
import { SalonProjectionView } from './patterns/views/SalonProjection'

export type { SalonProjectionProps } from './patterns/views/SalonProjection'

/** Period forecast / Salons and services. */
export const SalonProjection = createPattern(SalonProjectionView)
