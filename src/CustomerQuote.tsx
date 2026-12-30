import { createPattern } from './patterns/Pattern'
import { CustomerQuoteView } from './patterns/views/CustomerQuote'

export type { CustomerQuoteProps } from './patterns/views/CustomerQuote'

/** Author of review. */
export const CustomerQuote = createPattern(CustomerQuoteView)
