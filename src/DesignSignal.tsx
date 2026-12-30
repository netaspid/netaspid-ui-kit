import { createPattern } from './patterns/Pattern'
import { DesignSignalView } from './patterns/views/DesignSignal'

export type { DesignSignalProps } from './patterns/views/DesignSignal'

/** Analytics dashboard / Designing. */
export const DesignSignal = createPattern(DesignSignalView)
