import { createPattern } from './patterns/Pattern'
import { MoveReportView } from './patterns/views/MoveReport'

export type { MoveReportProps } from './patterns/views/MoveReport'

/** Export report / Relocations. */
export const MoveReport = createPattern(MoveReportView)
