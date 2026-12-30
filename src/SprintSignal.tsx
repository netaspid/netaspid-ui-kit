import { createPattern } from './patterns/Pattern'
import { SprintSignalView } from './patterns/views/SprintSignal'

export type { SprintSignalProps } from './patterns/views/SprintSignal'

/** Analytics dashboard / Team resources. */
export const SprintSignal = createPattern(SprintSignalView)
