import { createPattern } from './patterns/Pattern'
import { MaintenanceLockView } from './patterns/views/MaintenanceLock'

export type { MaintenanceLockProps } from './patterns/views/MaintenanceLock'

/** Mode of service. */
export const MaintenanceLock = createPattern(MaintenanceLockView)
