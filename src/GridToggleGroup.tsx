import { createPattern } from './patterns/Pattern'
import { GridToggleGroupView } from './patterns/views/GridToggleGroup'

export type { GridToggleGroupProps } from './patterns/views/GridToggleGroup'

/** Channels / The power grid. */
export const GridToggleGroup = createPattern(GridToggleGroupView)
