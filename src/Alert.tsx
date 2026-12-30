import { createPattern } from './patterns/Pattern'
import { AlertView } from './patterns/views/Alert'

export type { AlertProps } from './patterns/views/Alert'

/** Alert. */
export const Alert = createPattern(AlertView)
