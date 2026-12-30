import { createPattern } from './patterns/Pattern'
import { FilePermissionView } from './patterns/views/FilePermission'

export type { FilePermissionProps } from './patterns/views/FilePermission'

/** Access to the file. */
export const FilePermission = createPattern(FilePermissionView)
