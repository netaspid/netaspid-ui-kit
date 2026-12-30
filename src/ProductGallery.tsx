import { createPattern } from './patterns/Pattern'
import { ProductGalleryView } from './patterns/views/ProductGallery'

export type { ProductGalleryProps } from './patterns/views/ProductGallery'

/** Merchandise gallery. */
export const ProductGallery = createPattern(ProductGalleryView)
