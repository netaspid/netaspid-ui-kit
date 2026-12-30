import { createPattern } from './patterns/Pattern'
import { CloudPairView } from './patterns/views/CloudPair'

export type { CloudPairProps } from './patterns/views/CloudPair'

/** Record comparison / Cloud resources. */
export const CloudPair = createPattern(CloudPairView)
