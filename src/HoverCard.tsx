import { createPattern } from './patterns/Pattern'
import { HoverCardView } from './patterns/views/HoverCard'

export type { HoverCardProps } from './patterns/views/HoverCard'

/** Pointing card. */
export const HoverCard = createPattern(HoverCardView)
