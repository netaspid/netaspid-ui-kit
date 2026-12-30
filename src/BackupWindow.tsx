import { createPattern } from './patterns/Pattern'
import { BackupWindowView } from './patterns/views/BackupWindow'

export type { BackupWindowProps } from './patterns/views/BackupWindow'

/** Copy window. */
export const BackupWindow = createPattern(BackupWindowView)
