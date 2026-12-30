import { createPattern } from './patterns/Pattern'
import { ParallelCoordinatesView } from './patterns/views/ParallelCoordinates'

export type { ParallelCoordinatesProps } from './patterns/views/ParallelCoordinates'

/** Parallel axes. */
export const ParallelCoordinates = createPattern(ParallelCoordinatesView)
