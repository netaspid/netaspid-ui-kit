import { createPattern } from './patterns/Pattern'
import { CloudShareView } from './patterns/views/CloudShare'

export type { CloudShareProps } from './patterns/views/CloudShare'

/** Metric breakdown / Cloud resources. */
export const CloudShare = createPattern(CloudShareView)
