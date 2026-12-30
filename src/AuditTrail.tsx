import { createPattern } from './patterns/Pattern'
import { AuditTrailView } from './patterns/views/AuditTrail'

export type { AuditTrailProps } from './patterns/views/AuditTrail'

/** Editing magazine. */
export const AuditTrail = createPattern(AuditTrailView)
