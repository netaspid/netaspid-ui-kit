import { createPattern } from './patterns/Pattern'
import { FieldPairView } from './patterns/views/FieldPair'

export type { FieldPairProps } from './patterns/views/FieldPair'

/** Record comparison / On-site service. */
export const FieldPair = createPattern(FieldPairView)
