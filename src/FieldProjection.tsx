import { createPattern } from './patterns/Pattern'
import { FieldProjectionView } from './patterns/views/FieldProjection'

export type { FieldProjectionProps } from './patterns/views/FieldProjection'

/** Period forecast / On-site service. */
export const FieldProjection = createPattern(FieldProjectionView)
