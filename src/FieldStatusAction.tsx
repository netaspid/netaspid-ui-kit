import { createPattern } from './patterns/Pattern'
import { FieldStatusActionView } from './patterns/views/FieldStatusAction'

export type { FieldStatusActionProps } from './patterns/views/FieldStatusAction'

/** Status action / On-site service. */
export const FieldStatusAction = createPattern(FieldStatusActionView)
