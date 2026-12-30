import { createPattern } from './patterns/Pattern'
import { VisuallyHiddenView } from './patterns/views/VisuallyHidden'

export type { VisuallyHiddenProps } from './patterns/views/VisuallyHidden'

/** Available signature. */
export const VisuallyHidden = createPattern(VisuallyHiddenView)
