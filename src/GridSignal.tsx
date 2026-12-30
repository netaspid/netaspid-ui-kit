import { createPattern } from './patterns/Pattern'
import { GridSignalView } from './patterns/views/GridSignal'

export type { GridSignalProps } from './patterns/views/GridSignal'

/** Analytics dashboard / The power grid. */
export const GridSignal = createPattern(GridSignalView)
