import { createPattern } from './patterns/Pattern'
import { StudioPairView } from './patterns/views/StudioPair'

export type { StudioPairProps } from './patterns/views/StudioPair'

/** Record comparison / Photo studios. */
export const StudioPair = createPattern(StudioPairView)
