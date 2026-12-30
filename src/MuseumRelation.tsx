import { createPattern } from './patterns/Pattern'
import { MuseumRelationView } from './patterns/views/MuseumRelation'

export type { MuseumRelationProps } from './patterns/views/MuseumRelation'

/** Related item / Museum funds. */
export const MuseumRelation = createPattern(MuseumRelationView)
