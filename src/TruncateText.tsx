import { createPattern } from './patterns/Pattern'
import { TruncateTextView } from './patterns/views/TruncateText'

export type { TruncateTextProps } from './patterns/views/TruncateText'

/** Consolidated text. */
export const TruncateText = createPattern(TruncateTextView)
