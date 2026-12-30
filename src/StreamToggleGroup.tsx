import { createPattern } from './patterns/Pattern'
import { StreamToggleGroupView } from './patterns/views/StreamToggleGroup'

export type { StreamToggleGroupProps } from './patterns/views/StreamToggleGroup'

/** Channels / Streaming. */
export const StreamToggleGroup = createPattern(StreamToggleGroupView)
