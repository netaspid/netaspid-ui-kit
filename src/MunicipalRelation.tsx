import { createPattern } from './patterns/Pattern'
import { MunicipalRelationView } from './patterns/views/MunicipalRelation'

export type { MunicipalRelationProps } from './patterns/views/MunicipalRelation'

/** Related item / Urban services. */
export const MunicipalRelation = createPattern(MunicipalRelationView)
