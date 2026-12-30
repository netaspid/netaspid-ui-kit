import { createPattern } from './patterns/Pattern'
import { TeamDashboardView } from './patterns/views/TeamDashboard'

export type { TeamDashboardProps } from './patterns/views/TeamDashboard'

/** Team dashboard. */
export const TeamDashboard = createPattern(TeamDashboardView)
