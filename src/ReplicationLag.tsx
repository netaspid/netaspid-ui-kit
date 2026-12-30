import { createPattern } from './patterns/Pattern'
import { ReplicationLagView } from './patterns/views/ReplicationLag'

export type { ReplicationLagProps } from './patterns/views/ReplicationLag'

/** Backlog of the copy. */
export const ReplicationLag = createPattern(ReplicationLagView)
