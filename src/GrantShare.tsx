import { createPattern } from './patterns/Pattern'
import { GrantShareView } from './patterns/views/GrantShare'

export type { GrantShareProps } from './patterns/views/GrantShare'

/** Metric breakdown / Grants. */
export const GrantShare = createPattern(GrantShareView)
