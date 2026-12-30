import { createPattern } from './patterns/Pattern'
import { FieldSceneView } from './patterns/views/FieldScene'

export type { FieldSceneProps } from './patterns/views/FieldScene'

/** Brigade route. */
export const FieldScene = createPattern(FieldSceneView)
