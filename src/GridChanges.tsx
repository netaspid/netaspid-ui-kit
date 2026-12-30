import { createPattern } from './patterns/Pattern'
import { GridChangesView } from './patterns/views/GridChanges'

export type { GridChangesProps } from './patterns/views/GridChanges'

/** Change preview / The power grid. */
export const GridChanges = createPattern(GridChangesView)
