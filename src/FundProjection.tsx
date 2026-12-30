import { createPattern } from './patterns/Pattern'
import { FundProjectionView } from './patterns/views/FundProjection'

export type { FundProjectionProps } from './patterns/views/FundProjection'

/** Period forecast / Charity. */
export const FundProjection = createPattern(FundProjectionView)
