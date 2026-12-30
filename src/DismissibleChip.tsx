import { createPattern } from './patterns/Pattern'
import { DismissibleChipView } from './patterns/views/DismissibleChip'

export type { DismissibleChipProps } from './patterns/views/DismissibleChip'

/** Removable marker. */
export const DismissibleChip = createPattern(DismissibleChipView)
