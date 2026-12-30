import { createPattern } from './patterns/Pattern'
import { ArticleCoverView } from './patterns/views/ArticleCover'

export type { ArticleCoverProps } from './patterns/views/ArticleCover'

/** Article cover. */
export const ArticleCover = createPattern(ArticleCoverView)
