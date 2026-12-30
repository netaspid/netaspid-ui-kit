import { createPattern } from './patterns/Pattern'
import { ReviewPhotosView } from './patterns/views/ReviewPhotos'

export type { ReviewPhotosProps } from './patterns/views/ReviewPhotos'

/** Photos of buyers. */
export const ReviewPhotos = createPattern(ReviewPhotosView)
