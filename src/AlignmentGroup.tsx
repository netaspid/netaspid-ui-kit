import { createPattern } from './patterns/Pattern'
import { AlignmentGroupView } from './patterns/views/AlignmentGroup'

export type { AlignmentGroupProps } from './patterns/views/AlignmentGroup'

/** Alignment. */
export const AlignmentGroup = createPattern(AlignmentGroupView)
