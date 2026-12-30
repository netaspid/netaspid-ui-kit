import { createPattern } from './patterns/Pattern'
import { AirSignalView } from './patterns/views/AirSignal'

export type { AirSignalProps } from './patterns/views/AirSignal'

/** Analytics dashboard / Air quality. */
export const AirSignal = createPattern(AirSignalView)
