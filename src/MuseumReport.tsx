import { createPattern } from './patterns/Pattern'
import { MuseumReportView } from './patterns/views/MuseumReport'

export type { MuseumReportProps } from './patterns/views/MuseumReport'

/** Export report / Museum funds. */
export const MuseumReport = createPattern(MuseumReportView)
