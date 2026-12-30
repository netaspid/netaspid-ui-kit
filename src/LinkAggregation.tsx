import { createPattern } from './patterns/Pattern'
import { LinkAggregationView } from './patterns/views/LinkAggregation'

export type { LinkAggregationProps } from './patterns/views/LinkAggregation'

/** Line aggregation. */
export const LinkAggregation = createPattern(LinkAggregationView)
