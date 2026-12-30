import { createPattern } from './patterns/Pattern'
import { UptimeTargetView } from './patterns/views/UptimeTarget'

export type { UptimeTargetProps } from './patterns/views/UptimeTarget'

/** Accessibility objective. */
export const UptimeTarget = createPattern(UptimeTargetView)
