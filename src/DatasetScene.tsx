import { createPattern } from './patterns/Pattern'
import { DatasetSceneView } from './patterns/views/DatasetScene'

export type { DatasetSceneProps } from './patterns/views/DatasetScene'

/** Monitoring of markings. */
export const DatasetScene = createPattern(DatasetSceneView)
