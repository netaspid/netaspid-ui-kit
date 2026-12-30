import { createPattern } from './patterns/Pattern'
import { CallToActionView } from './patterns/views/CallToAction'

export type { CallToActionProps } from './patterns/views/CallToAction'

/** Call to action. */
export const CallToAction = createPattern(CallToActionView)
