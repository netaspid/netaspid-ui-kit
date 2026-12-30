import { createPattern } from './patterns/Pattern'
import { DevSignalView } from './patterns/views/DevSignal'

export type { DevSignalProps } from './patterns/views/DevSignal'

/** Analytics dashboard / Development of software. */
export const DevSignal = createPattern(DevSignalView)
