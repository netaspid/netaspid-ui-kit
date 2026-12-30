import { createPattern } from './patterns/Pattern'
import { RelatedPostsView } from './patterns/views/RelatedPosts'

export type { RelatedPostsProps } from './patterns/views/RelatedPosts'

/** Similar material. */
export const RelatedPosts = createPattern(RelatedPostsView)
