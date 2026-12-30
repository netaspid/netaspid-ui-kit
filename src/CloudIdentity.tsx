import { createPattern } from './patterns/Pattern'
import { CloudIdentityView } from './patterns/views/CloudIdentity'

export type { CloudIdentityProps } from './patterns/views/CloudIdentity'

/** Item details / Cloud resources. */
export const CloudIdentity = createPattern(CloudIdentityView)
