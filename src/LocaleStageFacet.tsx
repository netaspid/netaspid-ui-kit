import { createPattern } from './patterns/Pattern'
import { LocaleStageFacetView } from './patterns/views/LocaleStageFacet'

export type { LocaleStageFacetProps } from './patterns/views/LocaleStageFacet'

/** Stage filter / Translations. */
export const LocaleStageFacet = createPattern(LocaleStageFacetView)
