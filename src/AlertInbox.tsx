import { createPattern } from './patterns/Pattern'
import { AlertInboxView } from './patterns/views/AlertInbox'

export type { AlertInboxProps } from './patterns/views/AlertInbox'

/** Signal queue. */
export const AlertInbox = createPattern(AlertInboxView)
