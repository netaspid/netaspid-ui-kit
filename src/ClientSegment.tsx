import { createPattern } from './patterns/Pattern'
import { ClientSegmentView } from './patterns/views/ClientSegment'

export type { ClientSegmentProps } from './patterns/views/ClientSegment'

/** Customer segments. */
export const ClientSegment = createPattern(ClientSegmentView)
