import { createPattern } from './patterns/Pattern'
import { SalonPairView } from './patterns/views/SalonPair'

export type { SalonPairProps } from './patterns/views/SalonPair'

/** Record comparison / Salons and services. */
export const SalonPair = createPattern(SalonPairView)
