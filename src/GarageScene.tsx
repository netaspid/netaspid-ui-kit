import { createPattern } from './patterns/Pattern'
import { GarageSceneView } from './patterns/views/GarageScene'

export type { GarageSceneProps } from './patterns/views/GarageScene'

/** Record of service. */
export const GarageScene = createPattern(GarageSceneView)
