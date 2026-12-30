import { createPattern } from './patterns/Pattern'
import { MediaStatusActionView } from './patterns/views/MediaStatusAction'

export type { MediaStatusActionProps } from './patterns/views/MediaStatusAction'

/** Status action / Media planning. */
export const MediaStatusAction = createPattern(MediaStatusActionView)
