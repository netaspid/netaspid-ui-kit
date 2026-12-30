import { createPattern } from './patterns/Pattern'
import { FleetSceneView } from './patterns/views/FleetScene'

export type { FleetSceneProps } from './patterns/views/FleetScene'

/** Release of transport. */
export const FleetScene = createPattern(FleetSceneView)
