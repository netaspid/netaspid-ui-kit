import { createPattern } from './patterns/Pattern'
import { ProductCardView } from './patterns/views/ProductCard'

export type { ProductCardProps } from './patterns/views/ProductCard'

/** Trade card. */
export const ProductCard = createPattern(ProductCardView)
