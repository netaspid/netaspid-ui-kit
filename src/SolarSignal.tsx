import { createPattern } from './patterns/Pattern'
import { SolarSignalView } from './patterns/views/SolarSignal'

export type { SolarSignalProps } from './patterns/views/SolarSignal'

/** Analytics dashboard / Solar power. */
export const SolarSignal = createPattern(SolarSignalView)
