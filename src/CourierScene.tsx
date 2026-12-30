import { createPattern } from './patterns/Pattern'
import { CourierSceneView } from './patterns/views/CourierScene'

export type { CourierSceneProps } from './patterns/views/CourierScene'

/** A courier flight. */
export const CourierScene = createPattern(CourierSceneView)
