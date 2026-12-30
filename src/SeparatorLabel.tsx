import { createPattern } from './patterns/Pattern'
import { SeparatorLabelView } from './patterns/views/SeparatorLabel'

export type { SeparatorLabelProps } from './patterns/views/SeparatorLabel'

/** Section separator. */
export const SeparatorLabel = createPattern(SeparatorLabelView)
