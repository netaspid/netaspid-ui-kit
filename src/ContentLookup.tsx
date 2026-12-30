import { createPattern } from './patterns/Pattern'
import { ContentLookupView } from './patterns/views/ContentLookup'

export type { ContentLookupProps } from './patterns/views/ContentLookup'

/** Item lookup / Editorial. */
export const ContentLookup = createPattern(ContentLookupView)
