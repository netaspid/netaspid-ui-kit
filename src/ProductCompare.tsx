import { createPattern } from './patterns/Pattern'
import { ProductCompareView } from './patterns/views/ProductCompare'

export type { ProductCompareProps } from './patterns/views/ProductCompare'

/** Differences in options. */
export const ProductCompare = createPattern(ProductCompareView)
