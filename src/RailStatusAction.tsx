import { createPattern } from './patterns/Pattern'
import { RailStatusActionView } from './patterns/views/RailStatusAction'

export type { RailStatusActionProps } from './patterns/views/RailStatusAction'

/** Status action / The railway. */
export const RailStatusAction = createPattern(RailStatusActionView)
