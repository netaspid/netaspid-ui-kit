import { createPattern } from './patterns/Pattern'
import { WorkshopLookupView } from './patterns/views/WorkshopLookup'

export type { WorkshopLookupProps } from './patterns/views/WorkshopLookup'

/** Item lookup / Production. */
export const WorkshopLookup = createPattern(WorkshopLookupView)
