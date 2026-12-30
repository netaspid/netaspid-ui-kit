import { createPattern } from './patterns/Pattern'
import { FieldSelectionTotalView } from './patterns/views/FieldSelectionTotal'

export type { FieldSelectionTotalProps } from './patterns/views/FieldSelectionTotal'

/** Selection total / On-site service. */
export const FieldSelectionTotal = createPattern(FieldSelectionTotalView)
