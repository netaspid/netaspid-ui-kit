import { createPattern } from './patterns/Pattern'
import { TimezoneOffsetView } from './patterns/views/TimezoneOffset'

export type { TimezoneOffsetProps } from './patterns/views/TimezoneOffset'

/** Displacement UTC. */
export const TimezoneOffset = createPattern(TimezoneOffsetView)
