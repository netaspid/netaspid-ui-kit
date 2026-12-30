import { createPattern } from './patterns/Pattern'
import { GridRelationView } from './patterns/views/GridRelation'

export type { GridRelationProps } from './patterns/views/GridRelation'

/** Related item / The power grid. */
export const GridRelation = createPattern(GridRelationView)
