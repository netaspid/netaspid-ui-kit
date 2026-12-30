import { createPattern } from './patterns/Pattern'
import { TowerSceneView } from './patterns/views/TowerScene'

export type { TowerSceneProps } from './patterns/views/TowerScene'

/** Quality control of communications. */
export const TowerScene = createPattern(TowerSceneView)
