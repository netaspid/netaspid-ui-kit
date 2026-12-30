import { createPattern } from './patterns/Pattern'
import { MediaStageFacetView } from './patterns/views/MediaStageFacet'

export type { MediaStageFacetProps } from './patterns/views/MediaStageFacet'

/** Stage filter / Media planning. */
export const MediaStageFacet = createPattern(MediaStageFacetView)
