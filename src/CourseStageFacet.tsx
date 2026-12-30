import { createPattern } from './patterns/Pattern'
import { CourseStageFacetView } from './patterns/views/CourseStageFacet'

export type { CourseStageFacetProps } from './patterns/views/CourseStageFacet'

/** Stage filter / Online learning. */
export const CourseStageFacet = createPattern(CourseStageFacetView)
