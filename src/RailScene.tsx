import { createPattern } from './patterns/Pattern'
import { RailSceneView } from './patterns/views/RailScene'

export type { RailSceneProps } from './patterns/views/RailScene'

/** Flight through stations. */
export const RailScene = createPattern(RailSceneView)
