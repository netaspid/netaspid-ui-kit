import { createPattern } from './patterns/Pattern'
import { LicenseStageFacetView } from './patterns/views/LicenseStageFacet'

export type { LicenseStageFacetProps } from './patterns/views/LicenseStageFacet'

/** Stage filter / Subscriptions and licences. */
export const LicenseStageFacet = createPattern(LicenseStageFacetView)
