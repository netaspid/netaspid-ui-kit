import { createPattern } from './patterns/Pattern'
import { FinanceOverviewView } from './patterns/views/FinanceOverview'

export type { FinanceOverviewProps } from './patterns/views/FinanceOverview'

/** Financial review. */
export const FinanceOverview = createPattern(FinanceOverviewView)
