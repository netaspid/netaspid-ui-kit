import { createPattern } from './patterns/Pattern'
import { ProductTourView } from './patterns/views/ProductTour'

export type { ProductTourProps } from './patterns/views/ProductTour'

/** Service tour. */
export const ProductTour = createPattern(ProductTourView)
