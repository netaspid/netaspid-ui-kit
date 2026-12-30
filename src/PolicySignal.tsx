import { createPattern } from './patterns/Pattern'
import { PolicySignalView } from './patterns/views/PolicySignal'

export type { PolicySignalProps } from './patterns/views/PolicySignal'

/** Analytics dashboard / Insurance. */
export const PolicySignal = createPattern(PolicySignalView)
