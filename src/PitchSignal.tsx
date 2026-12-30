import { createPattern } from './patterns/Pattern'
import { PitchSignalView } from './patterns/views/PitchSignal'

export type { PitchSignalProps } from './patterns/views/PitchSignal'

/** Analytics dashboard / Advertising agency. */
export const PitchSignal = createPattern(PitchSignalView)
