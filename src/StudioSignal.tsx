import { createPattern } from './patterns/Pattern'
import { StudioSignalView } from './patterns/views/StudioSignal'

export type { StudioSignalProps } from './patterns/views/StudioSignal'

/** Analytics dashboard / Photo studios. */
export const StudioSignal = createPattern(StudioSignalView)
