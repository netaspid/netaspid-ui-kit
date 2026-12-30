import { createPattern } from './patterns/Pattern'
import { MediaLookupView } from './patterns/views/MediaLookup'

export type { MediaLookupProps } from './patterns/views/MediaLookup'

/** Item lookup / Media planning. */
export const MediaLookup = createPattern(MediaLookupView)
