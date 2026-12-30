import { createPattern } from './patterns/Pattern'
import { DatasetRuleView } from './patterns/views/DatasetRule'

export type { DatasetRuleProps } from './patterns/views/DatasetRule'

/** Selection rule / Data markup. */
export const DatasetRule = createPattern(DatasetRuleView)
