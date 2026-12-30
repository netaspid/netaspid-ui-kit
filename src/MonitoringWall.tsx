import { createPattern } from './patterns/Pattern'
import { MonitoringWallView } from './patterns/views/MonitoringWall'

export type { MonitoringWallProps } from './patterns/views/MonitoringWall'

/** Monitoring screen. */
export const MonitoringWall = createPattern(MonitoringWallView)
