import { createPattern } from './patterns/Pattern'
import { CountBubbleView } from './patterns/views/CountBubble'

export type { CountBubbleProps } from './patterns/views/CountBubble'

/** Counter report. */
export const CountBubble = createPattern(CountBubbleView)
