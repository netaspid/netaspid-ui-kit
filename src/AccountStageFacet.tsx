import { createPattern } from './patterns/Pattern'
import { AccountStageFacetView } from './patterns/views/AccountStageFacet'

export type { AccountStageFacetProps } from './patterns/views/AccountStageFacet'

/** Stage filter / Banking. */
export const AccountStageFacet = createPattern(AccountStageFacetView)
