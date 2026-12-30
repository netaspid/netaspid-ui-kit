import { createPattern } from './patterns/Pattern'
import { BubbleView } from './patterns/views/Bubble'

export type { BubbleProps } from './patterns/views/Bubble'

/** Bubble chart. */
export const Bubble = createPattern(BubbleView)
