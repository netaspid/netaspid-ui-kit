import { createPattern } from './patterns/Pattern'
import { GridSceneView } from './patterns/views/GridScene'

export type { GridSceneProps } from './patterns/views/GridScene'

/** Peak load analysis. */
export const GridScene = createPattern(GridSceneView)
