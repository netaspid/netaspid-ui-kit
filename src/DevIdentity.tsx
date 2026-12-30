import { createPattern } from './patterns/Pattern'
import { DevIdentityView } from './patterns/views/DevIdentity'

export type { DevIdentityProps } from './patterns/views/DevIdentity'

/** Item details / Development of software. */
export const DevIdentity = createPattern(DevIdentityView)
