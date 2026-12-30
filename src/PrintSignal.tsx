import { createPattern } from './patterns/Pattern'
import { PrintSignalView } from './patterns/views/PrintSignal'

export type { PrintSignalProps } from './patterns/views/PrintSignal'

/** Analytics dashboard / Printing. */
export const PrintSignal = createPattern(PrintSignalView)
