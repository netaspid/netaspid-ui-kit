import { createPattern } from './patterns/Pattern'
import { EstateStatusActionView } from './patterns/views/EstateStatusAction'

export type { EstateStatusActionProps } from './patterns/views/EstateStatusAction'

/** Status action / Real estate. */
export const EstateStatusAction = createPattern(EstateStatusActionView)
