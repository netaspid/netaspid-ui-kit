import { createPattern } from './patterns/Pattern'
import { AccessDeniedView } from './patterns/views/AccessDenied'

export type { AccessDeniedProps } from './patterns/views/AccessDenied'

/** Access denied. */
export const AccessDenied = createPattern(AccessDeniedView)
