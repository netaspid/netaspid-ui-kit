import { createPattern } from './patterns/Pattern'
import { GridIdentityView } from './patterns/views/GridIdentity'

export type { GridIdentityProps } from './patterns/views/GridIdentity'

/** Item details / The power grid. */
export const GridIdentity = createPattern(GridIdentityView)
