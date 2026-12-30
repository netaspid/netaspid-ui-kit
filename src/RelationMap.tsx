import { createPattern } from './patterns/Pattern'
import { RelationMapView } from './patterns/views/RelationMap'

export type { RelationMapProps } from './patterns/views/RelationMap'

/** Related facilities. */
export const RelationMap = createPattern(RelationMapView)
