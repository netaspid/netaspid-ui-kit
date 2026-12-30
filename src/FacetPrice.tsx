import { createPattern } from './patterns/Pattern'
import { FacetPriceView } from './patterns/views/FacetPrice'

export type { FacetPriceProps } from './patterns/views/FacetPrice'

/** Price filter. */
export const FacetPrice = createPattern(FacetPriceView)
