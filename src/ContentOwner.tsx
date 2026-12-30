import { createPattern } from './patterns/Pattern'
import { ContentOwnerView } from './patterns/views/ContentOwner'

export type { ContentOwnerProps } from './patterns/views/ContentOwner'

/** Assignee selection / Editorial. */
export const ContentOwner = createPattern(ContentOwnerView)
