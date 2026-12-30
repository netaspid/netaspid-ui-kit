import { createPattern } from './patterns/Pattern'
import { UptimeStripView } from './patterns/views/UptimeStrip'

export type { UptimeStripProps } from './patterns/views/UptimeStrip'

/** Availability by day. */
export const UptimeStrip = createPattern(UptimeStripView)
