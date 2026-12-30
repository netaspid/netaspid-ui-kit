import { createPattern } from './patterns/Pattern'
import { SportPairView } from './patterns/views/SportPair'

export type { SportPairProps } from './patterns/views/SportPair'

/** Record comparison / Sports clubs. */
export const SportPair = createPattern(SportPairView)
