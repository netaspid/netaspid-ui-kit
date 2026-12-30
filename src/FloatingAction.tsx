import { createPattern } from './patterns/Pattern'
import { FloatingActionView } from './patterns/views/FloatingAction'

export type { FloatingActionProps } from './patterns/views/FloatingAction'

/** Floating action. */
export const FloatingAction = createPattern(FloatingActionView)
