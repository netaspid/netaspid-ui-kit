import { createPattern } from './patterns/Pattern'
import { AccountValueFieldView } from './patterns/views/AccountValueField'

export type { AccountValueFieldProps } from './patterns/views/AccountValueField'

/** Baseline deviation / Banking. */
export const AccountValueField = createPattern(AccountValueFieldView)
