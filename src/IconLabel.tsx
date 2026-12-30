import { createPattern } from './patterns/Pattern'
import { IconLabelView } from './patterns/views/IconLabel'

export type { IconLabelProps } from './patterns/views/IconLabel'

/** Signature with a sign. */
export const IconLabel = createPattern(IconLabelView)
