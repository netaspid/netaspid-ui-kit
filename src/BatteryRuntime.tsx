import { createPattern } from './patterns/Pattern'
import { BatteryRuntimeView } from './patterns/views/BatteryRuntime'

export type { BatteryRuntimeProps } from './patterns/views/BatteryRuntime'

/** Remnant charge. */
export const BatteryRuntime = createPattern(BatteryRuntimeView)
