import { createPattern } from './patterns/Pattern'
import { AccountSignalView } from './patterns/views/AccountSignal'

export type { AccountSignalProps } from './patterns/views/AccountSignal'

/** Analytics dashboard / Banking. */
export const AccountSignal = createPattern(AccountSignalView)
