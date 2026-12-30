import { createPattern } from './patterns/Pattern'
import { CloudOwnerView } from './patterns/views/CloudOwner'

export type { CloudOwnerProps } from './patterns/views/CloudOwner'

/** Assignee selection / Cloud resources. */
export const CloudOwner = createPattern(CloudOwnerView)
