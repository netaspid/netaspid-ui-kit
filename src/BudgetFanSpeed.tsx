import { createPattern } from './patterns/Pattern'
import { BudgetFanSpeedView } from './patterns/views/BudgetFanSpeed'

export type { BudgetFanSpeedProps } from './patterns/views/BudgetFanSpeed'

/** Regulator / Budget planning. */
export const BudgetFanSpeed = createPattern(BudgetFanSpeedView)
