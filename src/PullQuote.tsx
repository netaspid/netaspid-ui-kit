import { createPattern } from './patterns/Pattern'
import { PullQuoteView } from './patterns/views/PullQuote'

export type { PullQuoteProps } from './patterns/views/PullQuote'

/** Highlighted quote. */
export const PullQuote = createPattern(PullQuoteView)
