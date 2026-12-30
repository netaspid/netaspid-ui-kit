import { createPattern } from './patterns/Pattern'
import { BuildPairView } from './patterns/views/BuildPair'

export type { BuildPairProps } from './patterns/views/BuildPair'

/** Record comparison / Assembling systems. */
export const BuildPair = createPattern(BuildPairView)
