import { createPattern } from './patterns/Pattern'
import { SupportSignalView } from './patterns/views/SupportSignal'

export type { SupportSignalProps } from './patterns/views/SupportSignal'

/** Analytics dashboard / Support. */
export const SupportSignal = createPattern(SupportSignalView)
