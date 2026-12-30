import { createPattern } from './patterns/Pattern'
import { PortSceneView } from './patterns/views/PortScene'

export type { PortSceneProps } from './patterns/views/PortScene'

/** Transshipment. */
export const PortScene = createPattern(PortSceneView)
