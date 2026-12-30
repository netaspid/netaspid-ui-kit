import { createPattern } from './patterns/Pattern'
import { AccountRuleView } from './patterns/views/AccountRule'

export type { AccountRuleProps } from './patterns/views/AccountRule'

/** Selection rule / Banking. */
export const AccountRule = createPattern(AccountRuleView)
