import { createPattern } from './patterns/Pattern'
import { DesignSceneView } from './patterns/views/DesignScene'

export type { DesignSceneProps } from './patterns/views/DesignScene'

/** Review of the drawings. */
export const DesignScene = createPattern(DesignSceneView)
