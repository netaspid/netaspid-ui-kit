import { createPattern } from './patterns/Pattern'
import { LibraryRuleView } from './patterns/views/LibraryRule'

export type { LibraryRuleProps } from './patterns/views/LibraryRule'

/** Selection rule / Library. */
export const LibraryRule = createPattern(LibraryRuleView)
