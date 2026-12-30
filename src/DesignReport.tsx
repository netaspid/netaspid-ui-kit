import { createPattern } from './patterns/Pattern'
import { DesignReportView } from './patterns/views/DesignReport'

export type { DesignReportProps } from './patterns/views/DesignReport'

/** Export report / Designing. */
export const DesignReport = createPattern(DesignReportView)
