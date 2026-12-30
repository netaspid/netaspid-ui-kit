import { createPattern } from './patterns/Pattern'
import { PolicyStatusActionView } from './patterns/views/PolicyStatusAction'

export type { PolicyStatusActionProps } from './patterns/views/PolicyStatusAction'

/** Status action / Insurance. */
export const PolicyStatusAction = createPattern(PolicyStatusActionView)
