import { createPattern } from './patterns/Pattern'
import { StreamOwnerView } from './patterns/views/StreamOwner'

export type { StreamOwnerProps } from './patterns/views/StreamOwner'

/** Assignee selection / Streaming. */
export const StreamOwner = createPattern(StreamOwnerView)
