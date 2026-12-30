import { createPattern } from './patterns/Pattern'
import { ExpenseSceneView } from './patterns/views/ExpenseScene'

export type { ExpenseSceneProps } from './patterns/views/ExpenseScene'

/** Audit of expenditures. */
export const ExpenseScene = createPattern(ExpenseSceneView)
