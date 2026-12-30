import { createPattern } from './patterns/Pattern'
import { StickyCtaView } from './patterns/views/StickyCta'

export type { StickyCtaProps } from './patterns/views/StickyCta'

/** Fixed action. */
export const StickyCta = createPattern(StickyCtaView)
