import { createPattern } from './patterns/Pattern'
import { RailPairView } from './patterns/views/RailPair'

export type { RailPairProps } from './patterns/views/RailPair'

/** Record comparison / The railway. */
export const RailPair = createPattern(RailPairView)
