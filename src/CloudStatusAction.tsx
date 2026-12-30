import { createPattern } from './patterns/Pattern'
import { CloudStatusActionView } from './patterns/views/CloudStatusAction'

export type { CloudStatusActionProps } from './patterns/views/CloudStatusAction'

/** Status action / Cloud resources. */
export const CloudStatusAction = createPattern(CloudStatusActionView)
