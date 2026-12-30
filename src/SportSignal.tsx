import { createPattern } from './patterns/Pattern'
import { SportSignalView } from './patterns/views/SportSignal'

export type { SportSignalProps } from './patterns/views/SportSignal'

/** Analytics dashboard / Sports clubs. */
export const SportSignal = createPattern(SportSignalView)
