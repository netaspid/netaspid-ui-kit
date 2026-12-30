import { createPattern } from './patterns/Pattern'
import { MediaOwnerView } from './patterns/views/MediaOwner'

export type { MediaOwnerProps } from './patterns/views/MediaOwner'

/** Assignee selection / Media planning. */
export const MediaOwner = createPattern(MediaOwnerView)
