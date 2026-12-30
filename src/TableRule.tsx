import { createPattern } from './patterns/Pattern'
import { TableRuleView } from './patterns/views/TableRule'

export type { TableRuleProps } from './patterns/views/TableRule'

/** Selection rule / Restaurant. */
export const TableRule = createPattern(TableRuleView)
