import { createPattern } from './patterns/Pattern'
import { ProductZoomView } from './patterns/views/ProductZoom'

export type { ProductZoomProps } from './patterns/views/ProductZoom'

/** Area of increase. */
export const ProductZoom = createPattern(ProductZoomView)
