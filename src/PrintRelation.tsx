import { createPattern } from './patterns/Pattern'
import { PrintRelationView } from './patterns/views/PrintRelation'

export type { PrintRelationProps } from './patterns/views/PrintRelation'

/** Related item / Printing. */
export const PrintRelation = createPattern(PrintRelationView)
