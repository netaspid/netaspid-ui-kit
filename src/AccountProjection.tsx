import { createPattern } from './patterns/Pattern'
import { AccountProjectionView } from './patterns/views/AccountProjection'

export type { AccountProjectionProps } from './patterns/views/AccountProjection'

/** Period forecast / Banking. */
export const AccountProjection = createPattern(AccountProjectionView)
