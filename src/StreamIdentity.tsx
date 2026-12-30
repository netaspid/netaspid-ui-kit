import { createPattern } from './patterns/Pattern'
import { StreamIdentityView } from './patterns/views/StreamIdentity'

export type { StreamIdentityProps } from './patterns/views/StreamIdentity'

/** Item details / Streaming. */
export const StreamIdentity = createPattern(StreamIdentityView)
