import { createPattern } from './patterns/Pattern'
import { PrintSceneView } from './patterns/views/PrintScene'

export type { PrintSceneProps } from './patterns/views/PrintScene'

/** Issue of circulation. */
export const PrintScene = createPattern(PrintSceneView)
