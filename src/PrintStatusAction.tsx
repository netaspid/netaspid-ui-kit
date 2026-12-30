import { createPattern } from './patterns/Pattern'
import { PrintStatusActionView } from './patterns/views/PrintStatusAction'

export type { PrintStatusActionProps } from './patterns/views/PrintStatusAction'

/** Status action / Printing. */
export const PrintStatusAction = createPattern(PrintStatusActionView)
