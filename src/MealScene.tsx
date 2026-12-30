import { createPattern } from './patterns/Pattern'
import { MealSceneView } from './patterns/views/MealScene'

export type { MealSceneProps } from './patterns/views/MealScene'

/** Order from the kitchen. */
export const MealScene = createPattern(MealSceneView)
