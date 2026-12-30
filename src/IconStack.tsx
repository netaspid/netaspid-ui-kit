import { createPattern } from './patterns/Pattern'
import { IconStackView } from './patterns/views/IconStack'

export type { IconStackProps } from './patterns/views/IconStack'

/** Composite sign. */
export const IconStack = createPattern(IconStackView)
