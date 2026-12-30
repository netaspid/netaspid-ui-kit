import { createPattern } from './patterns/Pattern'
import { GridStatusActionView } from './patterns/views/GridStatusAction'

export type { GridStatusActionProps } from './patterns/views/GridStatusAction'

/** Status action / The power grid. */
export const GridStatusAction = createPattern(GridStatusActionView)
