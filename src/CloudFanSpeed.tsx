import { createPattern } from './patterns/Pattern'
import { CloudFanSpeedView } from './patterns/views/CloudFanSpeed'

export type { CloudFanSpeedProps } from './patterns/views/CloudFanSpeed'

/** Regulator / Cloud resources. */
export const CloudFanSpeed = createPattern(CloudFanSpeedView)
