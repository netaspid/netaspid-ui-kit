import { createPattern } from './patterns/Pattern'
import { BuildStatusActionView } from './patterns/views/BuildStatusAction'

export type { BuildStatusActionProps } from './patterns/views/BuildStatusAction'

/** Status action / Assembling systems. */
export const BuildStatusAction = createPattern(BuildStatusActionView)
