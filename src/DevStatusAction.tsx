import { createPattern } from './patterns/Pattern'
import { DevStatusActionView } from './patterns/views/DevStatusAction'

export type { DevStatusActionProps } from './patterns/views/DevStatusAction'

/** Status action / Development of software. */
export const DevStatusAction = createPattern(DevStatusActionView)
