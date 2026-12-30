import { createPattern } from './patterns/Pattern'
import { SprintProjectionView } from './patterns/views/SprintProjection'

export type { SprintProjectionProps } from './patterns/views/SprintProjection'

/** Period forecast / Team resources. */
export const SprintProjection = createPattern(SprintProjectionView)
