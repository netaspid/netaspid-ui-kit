import { createPattern } from './patterns/Pattern'
import { GrantProjectionView } from './patterns/views/GrantProjection'

export type { GrantProjectionProps } from './patterns/views/GrantProjection'

/** Period forecast / Grants. */
export const GrantProjection = createPattern(GrantProjectionView)
