import { createPattern } from './patterns/Pattern'
import { StreamRelationView } from './patterns/views/StreamRelation'

export type { StreamRelationProps } from './patterns/views/StreamRelation'

/** Related item / Streaming. */
export const StreamRelation = createPattern(StreamRelationView)
