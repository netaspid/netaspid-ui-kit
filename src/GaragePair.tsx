import { createPattern } from './patterns/Pattern'
import { GaragePairView } from './patterns/views/GaragePair'

export type { GaragePairProps } from './patterns/views/GaragePair'

/** Record comparison / Autoservice. */
export const GaragePair = createPattern(GaragePairView)
