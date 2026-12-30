import { createPattern } from './patterns/Pattern'
import { LocaleReportView } from './patterns/views/LocaleReport'

export type { LocaleReportProps } from './patterns/views/LocaleReport'

/** Export report / Translations. */
export const LocaleReport = createPattern(LocaleReportView)
