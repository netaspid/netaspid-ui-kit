import { createPattern } from './patterns/Pattern'
import { SolarPairView } from './patterns/views/SolarPair'

export type { SolarPairProps } from './patterns/views/SolarPair'

/** Record comparison / Solar power. */
export const SolarPair = createPattern(SolarPairView)
