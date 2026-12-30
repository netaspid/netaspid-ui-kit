import { createPattern } from './patterns/Pattern'
import { ReturnsSignalView } from './patterns/views/ReturnsSignal'

export type { ReturnsSignalProps } from './patterns/views/ReturnsSignal'

/** Analytics dashboard / Reverse logistics. */
export const ReturnsSignal = createPattern(ReturnsSignalView)
