import { createPattern } from './patterns/Pattern'
import { FundSignalView } from './patterns/views/FundSignal'

export type { FundSignalProps } from './patterns/views/FundSignal'

/** Analytics dashboard / Charity. */
export const FundSignal = createPattern(FundSignalView)
