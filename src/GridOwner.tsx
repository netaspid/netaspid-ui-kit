import { createPattern } from './patterns/Pattern'
import { GridOwnerView } from './patterns/views/GridOwner'

export type { GridOwnerProps } from './patterns/views/GridOwner'

/** Assignee selection / The power grid. */
export const GridOwner = createPattern(GridOwnerView)
