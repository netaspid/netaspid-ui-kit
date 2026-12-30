import { createPattern } from './patterns/Pattern'
import { DashboardStudioView } from './patterns/views/DashboardStudio'

export type { DashboardStudioProps } from './patterns/views/DashboardStudio'

/** Dashboard designer. */
export const DashboardStudio = createPattern(DashboardStudioView)
