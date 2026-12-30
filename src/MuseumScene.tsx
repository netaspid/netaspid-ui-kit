import { createPattern } from './patterns/Pattern'
import { MuseumSceneView } from './patterns/views/MuseumScene'

export type { MuseumSceneProps } from './patterns/views/MuseumScene'

/** Recording. */
export const MuseumScene = createPattern(MuseumSceneView)
