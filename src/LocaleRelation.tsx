import { createPattern } from './patterns/Pattern'
import { LocaleRelationView } from './patterns/views/LocaleRelation'

export type { LocaleRelationProps } from './patterns/views/LocaleRelation'

/** Related item / Translations. */
export const LocaleRelation = createPattern(LocaleRelationView)
