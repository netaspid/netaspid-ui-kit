import { createPattern } from './patterns/Pattern'
import { WaterSignalView } from './patterns/views/WaterSignal'

export type { WaterSignalProps } from './patterns/views/WaterSignal'

/** Analytics dashboard / Water supply. */
export const WaterSignal = createPattern(WaterSignalView)
