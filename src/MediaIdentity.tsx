import { createPattern } from './patterns/Pattern'
import { MediaIdentityView } from './patterns/views/MediaIdentity'

export type { MediaIdentityProps } from './patterns/views/MediaIdentity'

/** Item details / Media planning. */
export const MediaIdentity = createPattern(MediaIdentityView)
