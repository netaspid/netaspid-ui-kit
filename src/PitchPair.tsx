import { createPattern } from './patterns/Pattern'
import { PitchPairView } from './patterns/views/PitchPair'

export type { PitchPairProps } from './patterns/views/PitchPair'

/** Record comparison / Advertising agency. */
export const PitchPair = createPattern(PitchPairView)
