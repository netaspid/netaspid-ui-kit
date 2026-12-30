import { createPattern } from './patterns/Pattern'
import { AgroStatusActionView } from './patterns/views/AgroStatusAction'

export type { AgroStatusActionProps } from './patterns/views/AgroStatusAction'

/** Status action / Greenhouses. */
export const AgroStatusAction = createPattern(AgroStatusActionView)
