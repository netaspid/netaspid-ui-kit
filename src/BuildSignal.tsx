import { createPattern } from './patterns/Pattern'
import { BuildSignalView } from './patterns/views/BuildSignal'

export type { BuildSignalProps } from './patterns/views/BuildSignal'

/** Analytics dashboard / Assembling systems. */
export const BuildSignal = createPattern(BuildSignalView)
