import { createPattern } from './patterns/Pattern'
import { MeetStageFacetView } from './patterns/views/MeetStageFacet'

export type { MeetStageFacetProps } from './patterns/views/MeetStageFacet'

/** Stage filter / Negotiating. */
export const MeetStageFacet = createPattern(MeetStageFacetView)
