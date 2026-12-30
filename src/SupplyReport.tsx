import { createPattern } from './patterns/Pattern'
import { SupplyReportView } from './patterns/views/SupplyReport'

export type { SupplyReportProps } from './patterns/views/SupplyReport'

/** Export report / Procurement. */
export const SupplyReport = createPattern(SupplyReportView)
