import { createPattern } from './patterns/Pattern'
import { InlineAlertView } from './patterns/views/InlineAlert'

export type { InlineAlertProps } from './patterns/views/InlineAlert'

/** Hint in the line. */
export const InlineAlert = createPattern(InlineAlertView)
