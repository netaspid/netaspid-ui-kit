import { createPattern } from './patterns/Pattern'
import { AlertRoutingView } from './patterns/views/AlertRouting'

export type { AlertRoutingProps } from './patterns/views/AlertRouting'

/** Alert channels. */
export const AlertRouting = createPattern(AlertRoutingView)
