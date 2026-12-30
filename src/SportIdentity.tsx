import { createPattern } from './patterns/Pattern'
import { SportIdentityView } from './patterns/views/SportIdentity'

export type { SportIdentityProps } from './patterns/views/SportIdentity'

/** Item details / Sports clubs. */
export const SportIdentity = createPattern(SportIdentityView)
