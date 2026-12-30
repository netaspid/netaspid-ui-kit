import { createPattern } from './patterns/Pattern'
import { GarageSignalView } from './patterns/views/GarageSignal'

export type { GarageSignalProps } from './patterns/views/GarageSignal'

/** Analytics dashboard / Autoservice. */
export const GarageSignal = createPattern(GarageSignalView)
