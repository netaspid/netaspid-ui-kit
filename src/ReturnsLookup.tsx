import { createPattern } from './patterns/Pattern'
import { ReturnsLookupView } from './patterns/views/ReturnsLookup'

export type { ReturnsLookupProps } from './patterns/views/ReturnsLookup'

/** Item lookup / Reverse logistics. */
export const ReturnsLookup = createPattern(ReturnsLookupView)
