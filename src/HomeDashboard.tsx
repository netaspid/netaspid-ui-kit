import { createPattern } from './patterns/Pattern'
import { HomeDashboardView } from './patterns/views/HomeDashboard'

export type { HomeDashboardProps } from './patterns/views/HomeDashboard'

/** Home panel. */
export const HomeDashboard = createPattern(HomeDashboardView)
