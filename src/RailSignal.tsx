import { createPattern } from './patterns/Pattern'
import { RailSignalView } from './patterns/views/RailSignal'

export type { RailSignalProps } from './patterns/views/RailSignal'

/** Analytics dashboard / The railway. */
export const RailSignal = createPattern(RailSignalView)
