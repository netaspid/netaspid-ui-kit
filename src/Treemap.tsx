import { createPattern } from './patterns/Pattern'
import { TreemapView } from './patterns/views/Treemap'

export type { TreemapProps } from './patterns/views/Treemap'

/** Volume map. */
export const Treemap = createPattern(TreemapView)
