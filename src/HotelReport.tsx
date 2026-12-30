import { createPattern } from './patterns/Pattern'
import { HotelReportView } from './patterns/views/HotelReport'

export type { HotelReportProps } from './patterns/views/HotelReport'

/** Export report / Hotels. */
export const HotelReport = createPattern(HotelReportView)
