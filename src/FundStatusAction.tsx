import { createPattern } from './patterns/Pattern'
import { FundStatusActionView } from './patterns/views/FundStatusAction'

export type { FundStatusActionProps } from './patterns/views/FundStatusAction'

/** Status action / Charity. */
export const FundStatusAction = createPattern(FundStatusActionView)
