import { createPattern } from './patterns/Pattern'
import { GrantStatusActionView } from './patterns/views/GrantStatusAction'

export type { GrantStatusActionProps } from './patterns/views/GrantStatusAction'

/** Status action / Grants. */
export const GrantStatusAction = createPattern(GrantStatusActionView)
