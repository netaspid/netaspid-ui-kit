import { createPattern } from './patterns/Pattern'
import { PortSignalView } from './patterns/views/PortSignal'

export type { PortSignalProps } from './patterns/views/PortSignal'

/** Analytics dashboard / Maritime logistics. */
export const PortSignal = createPattern(PortSignalView)
