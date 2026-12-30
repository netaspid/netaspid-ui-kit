import { createPattern } from './patterns/Pattern'
import { ProductSiteView } from './patterns/views/ProductSite'

export type { ProductSiteProps } from './patterns/views/ProductSite'

/** Product page. */
export const ProductSite = createPattern(ProductSiteView)
