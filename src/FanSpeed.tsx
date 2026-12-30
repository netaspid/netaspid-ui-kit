import { createPattern } from './patterns/Pattern'
import { FanSpeedView } from './patterns/views/FanSpeed'

export type { FanSpeedProps } from './patterns/views/FanSpeed'

/** Fan speed. */
export const FanSpeed = createPattern(FanSpeedView)
