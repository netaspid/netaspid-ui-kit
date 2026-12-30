import { createPattern } from './patterns/Pattern'
import { PolicyProjectionView } from './patterns/views/PolicyProjection'

export type { PolicyProjectionProps } from './patterns/views/PolicyProjection'

/** Period forecast / Insurance. */
export const PolicyProjection = createPattern(PolicyProjectionView)
