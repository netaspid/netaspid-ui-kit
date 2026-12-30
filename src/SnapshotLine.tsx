import { createPattern } from './patterns/Pattern'
import { SnapshotLineView } from './patterns/views/SnapshotLine'

export type { SnapshotLineProps } from './patterns/views/SnapshotLine'

/** History of photographs. */
export const SnapshotLine = createPattern(SnapshotLineView)
