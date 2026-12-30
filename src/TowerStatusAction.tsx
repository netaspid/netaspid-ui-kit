import { createPattern } from './patterns/Pattern'
import { TowerStatusActionView } from './patterns/views/TowerStatusAction'

export type { TowerStatusActionProps } from './patterns/views/TowerStatusAction'

/** Status action / Telecom. */
export const TowerStatusAction = createPattern(TowerStatusActionView)
