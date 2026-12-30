import { createPattern } from './patterns/Pattern'
import { GridLookupView } from './patterns/views/GridLookup'

export type { GridLookupProps } from './patterns/views/GridLookup'

/** Item lookup / The power grid. */
export const GridLookup = createPattern(GridLookupView)
