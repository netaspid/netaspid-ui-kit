import { createPattern } from './patterns/Pattern'
import { SalesDeskView } from './patterns/views/SalesDesk'

export type { SalesDeskProps } from './patterns/views/SalesDesk'

/** Transactions and contacts CRM. */
export const SalesDesk = createPattern(SalesDeskView)
