import { createPattern } from './patterns/Pattern'
import { AirPairView } from './patterns/views/AirPair'

export type { AirPairProps } from './patterns/views/AirPair'

/** Record comparison / Air quality. */
export const AirPair = createPattern(AirPairView)
