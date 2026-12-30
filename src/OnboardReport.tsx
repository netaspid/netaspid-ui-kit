import { createPattern } from './patterns/Pattern'
import { OnboardReportView } from './patterns/views/OnboardReport'

export type { OnboardReportProps } from './patterns/views/OnboardReport'

/** Export report / Staff adaptation. */
export const OnboardReport = createPattern(OnboardReportView)
