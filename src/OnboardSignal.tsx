import { createPattern } from './patterns/Pattern'
import { OnboardSignalView } from './patterns/views/OnboardSignal'

export type { OnboardSignalProps } from './patterns/views/OnboardSignal'

/** Analytics dashboard / Staff adaptation. */
export const OnboardSignal = createPattern(OnboardSignalView)
