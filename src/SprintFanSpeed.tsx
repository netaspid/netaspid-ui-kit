import { createPattern } from './patterns/Pattern'
import { SprintFanSpeedView } from './patterns/views/SprintFanSpeed'

export type { SprintFanSpeedProps } from './patterns/views/SprintFanSpeed'

/** Regulator / Team resources. */
export const SprintFanSpeed = createPattern(SprintFanSpeedView)
