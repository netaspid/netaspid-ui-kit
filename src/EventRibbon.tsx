import { createPattern } from './patterns/Pattern'
import { EventRibbonView } from './patterns/views/EventRibbon'

export type { EventRibbonProps } from './patterns/views/EventRibbon'

/** A ribbon of states. */
export const EventRibbon = createPattern(EventRibbonView)
