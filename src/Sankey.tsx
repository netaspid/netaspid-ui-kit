import { createPattern } from './patterns/Pattern'
import { SankeyView } from './patterns/views/Sankey'

export type { SankeyProps } from './patterns/views/Sankey'

/** Flow chart. */
export const Sankey = createPattern(SankeyView)
