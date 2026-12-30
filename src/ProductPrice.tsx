import { createPattern } from './patterns/Pattern'
import { ProductPriceView } from './patterns/views/ProductPrice'

export type { ProductPriceProps } from './patterns/views/ProductPrice'

/** Cost of position. */
export const ProductPrice = createPattern(ProductPriceView)
