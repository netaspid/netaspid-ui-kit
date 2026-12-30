import { createPattern } from './patterns/Pattern'
import { SnapshotView } from './patterns/views/Snapshot'

export type { SnapshotProps } from './patterns/views/Snapshot'

/** Picture. */
export const Snapshot = createPattern(SnapshotView)
