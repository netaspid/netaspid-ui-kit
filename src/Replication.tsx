import { createPattern } from './patterns/Pattern'
import { ReplicationView } from './patterns/views/Replication'

export type { ReplicationProps } from './patterns/views/Replication'

/** Replication. */
export const Replication = createPattern(ReplicationView)
