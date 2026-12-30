import { createPattern } from './patterns/Pattern'
import { NewsletterFieldView } from './patterns/views/NewsletterField'

export type { NewsletterFieldProps } from './patterns/views/NewsletterField'

/** Subscription for news. */
export const NewsletterField = createPattern(NewsletterFieldView)
