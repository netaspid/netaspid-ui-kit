import { createPattern } from './patterns/Pattern'
import { AnalyticsDashboardView } from './patterns/views/AnalyticsDashboard'

export type { AnalyticsDashboardProps } from './patterns/views/AnalyticsDashboard'

/** Analytics. */
export const AnalyticsDashboard = createPattern(AnalyticsDashboardView)
