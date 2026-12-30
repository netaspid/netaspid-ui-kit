import { createPattern } from './patterns/Pattern'
import { SportProjectionView } from './patterns/views/SportProjection'

export type { SportProjectionProps } from './patterns/views/SportProjection'

/** Period forecast / Sports clubs. */
export const SportProjection = createPattern(SportProjectionView)
