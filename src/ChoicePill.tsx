import { createPattern } from './patterns/Pattern'
import { ChoicePillView } from './patterns/views/ChoicePill'

export type { ChoicePillProps } from './patterns/views/ChoicePill'

/** Choice of regime. */
export const ChoicePill = createPattern(ChoicePillView)
