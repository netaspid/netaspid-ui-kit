import { createPattern } from './patterns/Pattern'
import { FulfillReportView } from './patterns/views/FulfillReport'

export type { FulfillReportProps } from './patterns/views/FulfillReport'

/** Export report / Warehouse and equipment. */
export const FulfillReport = createPattern(FulfillReportView)
