import { createPattern } from './patterns/Pattern'
import { DevicePairView } from './patterns/views/DevicePair'

export type { DevicePairProps } from './patterns/views/DevicePair'

/** Connecting the device. */
export const DevicePair = createPattern(DevicePairView)
