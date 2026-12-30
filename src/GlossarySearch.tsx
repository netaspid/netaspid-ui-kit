import { createPattern } from './patterns/Pattern'
import { GlossarySearchView } from './patterns/views/GlossarySearch'

export type { GlossarySearchProps } from './patterns/views/GlossarySearch'

/** Dictionary of terms. */
export const GlossarySearch = createPattern(GlossarySearchView)
