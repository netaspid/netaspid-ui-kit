import { createPattern } from './patterns/Pattern'
import { PopulationMirrorView } from './patterns/views/PopulationMirror'

export type { PopulationMirrorProps } from './patterns/views/PopulationMirror'

/** Group comparison. */
export const PopulationMirror = createPattern(PopulationMirrorView)
