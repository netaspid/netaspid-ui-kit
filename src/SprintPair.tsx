import { createPattern } from './patterns/Pattern'
import { SprintPairView } from './patterns/views/SprintPair'

export type { SprintPairProps } from './patterns/views/SprintPair'

/** Record comparison / Team resources. */
export const SprintPair = createPattern(SprintPairView)
