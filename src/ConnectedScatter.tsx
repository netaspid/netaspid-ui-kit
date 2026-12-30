import { createPattern } from './patterns/Pattern'
import { ConnectedScatterView } from './patterns/views/ConnectedScatter'

export type { ConnectedScatterProps } from './patterns/views/ConnectedScatter'

/** Trajectory of observations. */
export const ConnectedScatter = createPattern(ConnectedScatterView)
