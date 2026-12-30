import { createPattern } from './patterns/Pattern'
import { FundIdentityView } from './patterns/views/FundIdentity'

export type { FundIdentityProps } from './patterns/views/FundIdentity'

/** Item details / Charity. */
export const FundIdentity = createPattern(FundIdentityView)
