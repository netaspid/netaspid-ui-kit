import { createPattern } from './patterns/Pattern'
import { StudioLookupView } from './patterns/views/StudioLookup'

export type { StudioLookupProps } from './patterns/views/StudioLookup'

/** Item lookup / Photo studios. */
export const StudioLookup = createPattern(StudioLookupView)
