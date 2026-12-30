import { createPattern } from './patterns/Pattern'
import { StreamRuleView } from './patterns/views/StreamRule'

export type { StreamRuleProps } from './patterns/views/StreamRule'

/** Selection rule / Streaming. */
export const StreamRule = createPattern(StreamRuleView)
