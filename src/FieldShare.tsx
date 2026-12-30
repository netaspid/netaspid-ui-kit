import { createPattern } from './patterns/Pattern'
import { FieldShareView } from './patterns/views/FieldShare'

export type { FieldShareProps } from './patterns/views/FieldShare'

/** Metric breakdown / On-site service. */
export const FieldShare = createPattern(FieldShareView)
