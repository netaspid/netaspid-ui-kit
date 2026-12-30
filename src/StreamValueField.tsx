import { createPattern } from './patterns/Pattern'
import { StreamValueFieldView } from './patterns/views/StreamValueField'

export type { StreamValueFieldProps } from './patterns/views/StreamValueField'

/** Baseline deviation / Streaming. */
export const StreamValueField = createPattern(StreamValueFieldView)
