import { createPattern } from './patterns/Pattern'
import { SupportStatusActionView } from './patterns/views/SupportStatusAction'

export type { SupportStatusActionProps } from './patterns/views/SupportStatusAction'

/** Status action / Support. */
export const SupportStatusAction = createPattern(SupportStatusActionView)
