import { createPattern } from './patterns/Pattern'
import { NextActionView } from './patterns/views/NextAction'

export type { NextActionProps } from './patterns/views/NextAction'

/** Next contact. */
export const NextAction = createPattern(NextActionView)
