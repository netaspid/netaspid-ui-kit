import { createPattern } from './patterns/Pattern'
import { DataFreshnessView } from './patterns/views/DataFreshness'

export type { DataFreshnessProps } from './patterns/views/DataFreshness'

/** Data freshness. */
export const DataFreshness = createPattern(DataFreshnessView)
