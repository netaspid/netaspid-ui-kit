import { createPattern } from './patterns/Pattern'
import { GridProjectionView } from './patterns/views/GridProjection'

export type { GridProjectionProps } from './patterns/views/GridProjection'

/** Period forecast / The power grid. */
export const GridProjection = createPattern(GridProjectionView)
