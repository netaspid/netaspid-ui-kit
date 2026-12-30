import { createPattern } from './patterns/Pattern'
import { VenueReportView } from './patterns/views/VenueReport'

export type { VenueReportProps } from './patterns/views/VenueReport'

/** Export report / Tickets and events. */
export const VenueReport = createPattern(VenueReportView)
