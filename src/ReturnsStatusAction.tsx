import { createPattern } from './patterns/Pattern'
import { ReturnsStatusActionView } from './patterns/views/ReturnsStatusAction'

export type { ReturnsStatusActionProps } from './patterns/views/ReturnsStatusAction'

/** Status action / Reverse logistics. */
export const ReturnsStatusAction = createPattern(ReturnsStatusActionView)
