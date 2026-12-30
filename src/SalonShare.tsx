import { createPattern } from './patterns/Pattern'
import { SalonShareView } from './patterns/views/SalonShare'

export type { SalonShareProps } from './patterns/views/SalonShare'

/** Metric breakdown / Salons and services. */
export const SalonShare = createPattern(SalonShareView)
