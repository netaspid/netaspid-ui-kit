import { createPattern } from './patterns/Pattern'
import { GridRuleView } from './patterns/views/GridRule'

export type { GridRuleProps } from './patterns/views/GridRule'

/** Selection rule / The power grid. */
export const GridRule = createPattern(GridRuleView)
