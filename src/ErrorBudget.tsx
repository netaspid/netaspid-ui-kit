import { createPattern } from './patterns/Pattern'
import { ErrorBudgetView } from './patterns/views/ErrorBudget'

export type { ErrorBudgetProps } from './patterns/views/ErrorBudget'

/** Error budget. */
export const ErrorBudget = createPattern(ErrorBudgetView)
