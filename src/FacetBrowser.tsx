import { createPattern } from './patterns/Pattern'
import { FacetBrowserView } from './patterns/views/FacetBrowser'

export type { FacetBrowserProps } from './patterns/views/FacetBrowser'

/** Facet selection. */
export const FacetBrowser = createPattern(FacetBrowserView)
