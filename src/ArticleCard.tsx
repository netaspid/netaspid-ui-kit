import { createPattern } from './patterns/Pattern'
import { ArticleCardView } from './patterns/views/ArticleCard'

export type { ArticleCardProps } from './patterns/views/ArticleCard'

/** Article card. */
export const ArticleCard = createPattern(ArticleCardView)
