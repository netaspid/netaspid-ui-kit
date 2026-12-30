import { createPattern } from './patterns/Pattern'
import { DashboardGridView } from './patterns/views/DashboardGrid'

export type { DashboardGridProps } from './patterns/views/DashboardGrid'

/** Panel designer. */
export const DashboardGrid = createPattern(DashboardGridView)
