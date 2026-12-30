import { createPattern } from './patterns/Pattern'
import { CalloutView } from './patterns/views/Callout'

export type { CalloutProps } from './patterns/views/Callout'

/** Explanation highlighted. */
export const Callout = createPattern(CalloutView)
