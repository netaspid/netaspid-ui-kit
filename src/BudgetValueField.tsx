import { createPattern } from './patterns/Pattern'
import { BudgetValueFieldView } from './patterns/views/BudgetValueField'

export type { BudgetValueFieldProps } from './patterns/views/BudgetValueField'

/** Baseline deviation / Budget planning. */
export const BudgetValueField = createPattern(BudgetValueFieldView)
