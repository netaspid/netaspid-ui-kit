import { createPattern } from './patterns/Pattern'
import { SiteSearchView } from './patterns/views/SiteSearch'

export type { SiteSearchProps } from './patterns/views/SiteSearch'

/** Site search. */
export const SiteSearch = createPattern(SiteSearchView)
