import { createPattern } from './patterns/Pattern'
import { SportStatusActionView } from './patterns/views/SportStatusAction'

export type { SportStatusActionProps } from './patterns/views/SportStatusAction'

/** Status action / Sports clubs. */
export const SportStatusAction = createPattern(SportStatusActionView)
