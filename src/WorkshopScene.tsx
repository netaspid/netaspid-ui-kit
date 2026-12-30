import { createPattern } from './patterns/Pattern'
import { WorkshopSceneView } from './patterns/views/WorkshopScene'

export type { WorkshopSceneProps } from './patterns/views/WorkshopScene'

/** Production assignment. */
export const WorkshopScene = createPattern(WorkshopSceneView)
