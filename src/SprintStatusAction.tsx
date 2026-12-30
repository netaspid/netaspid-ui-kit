import { createPattern } from './patterns/Pattern'
import { SprintStatusActionView } from './patterns/views/SprintStatusAction'

export type { SprintStatusActionProps } from './patterns/views/SprintStatusAction'

/** Status action / Team resources. */
export const SprintStatusAction = createPattern(SprintStatusActionView)
