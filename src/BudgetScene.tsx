import { createPattern } from './patterns/Pattern'
import { BudgetSceneView } from './patterns/views/BudgetScene'

export type { BudgetSceneProps } from './patterns/views/BudgetScene'

/** Distribution of funds. */
export const BudgetScene = createPattern(BudgetSceneView)
