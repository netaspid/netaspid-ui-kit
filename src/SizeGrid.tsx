import { createPattern } from './patterns/Pattern'
import { SizeGridView } from './patterns/views/SizeGrid'

export type { SizeGridProps } from './patterns/views/SizeGrid'

/** Size availability. */
export const SizeGrid = createPattern(SizeGridView)
