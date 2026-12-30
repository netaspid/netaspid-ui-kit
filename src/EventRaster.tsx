import { createPattern } from './patterns/Pattern'
import { EventRasterView } from './patterns/views/EventRaster'

export type { EventRasterProps } from './patterns/views/EventRaster'

/** Map of events. */
export const EventRaster = createPattern(EventRasterView)
