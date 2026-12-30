import { createPattern } from './patterns/Pattern'
import { PermissionCellView } from './patterns/views/PermissionCell'

export type { PermissionCellProps } from './patterns/views/PermissionCell'

/** Effective law. */
export const PermissionCell = createPattern(PermissionCellView)
