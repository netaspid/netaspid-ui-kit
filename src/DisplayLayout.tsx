import { createPattern } from './patterns/Pattern'
import { DisplayLayoutView } from './patterns/views/DisplayLayout'

export type { DisplayLayoutProps } from './patterns/views/DisplayLayout'

/** Setting up displays. */
export const DisplayLayout = createPattern(DisplayLayoutView)
