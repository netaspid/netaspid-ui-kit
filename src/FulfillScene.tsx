import { createPattern } from './patterns/Pattern'
import { FulfillSceneView } from './patterns/views/FulfillScene'

export type { FulfillSceneProps } from './patterns/views/FulfillScene'

/** Package in stock. */
export const FulfillScene = createPattern(FulfillSceneView)
