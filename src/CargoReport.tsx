import { createPattern } from './patterns/Pattern'
import { CargoReportView } from './patterns/views/CargoReport'

export type { CargoReportProps } from './patterns/views/CargoReport'

/** Export report / Transportation. */
export const CargoReport = createPattern(CargoReportView)
