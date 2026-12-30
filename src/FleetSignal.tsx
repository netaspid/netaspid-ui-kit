import { createPattern } from './patterns/Pattern'
import { FleetSignalView } from './patterns/views/FleetSignal'

export type { FleetSignalProps } from './patterns/views/FleetSignal'

/** Analytics dashboard / Fleet management. */
export const FleetSignal = createPattern(FleetSignalView)
