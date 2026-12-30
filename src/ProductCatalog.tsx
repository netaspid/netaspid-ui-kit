import { createPattern } from './patterns/Pattern'
import { ProductCatalogView } from './patterns/views/ProductCatalog'

export type { ProductCatalogProps } from './patterns/views/ProductCatalog'

/** Shop catalogue. */
export const ProductCatalog = createPattern(ProductCatalogView)
