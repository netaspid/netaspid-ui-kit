import { createPattern } from './patterns/Pattern'
import { VenuePairView } from './patterns/views/VenuePair'

export type { VenuePairProps } from './patterns/views/VenuePair'

/** Record comparison / Tickets and events. */
export const VenuePair = createPattern(VenuePairView)
