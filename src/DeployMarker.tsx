import { createPattern } from './patterns/Pattern'
import { DeployMarkerView } from './patterns/views/DeployMarker'

export type { DeployMarkerProps } from './patterns/views/DeployMarker'

/** Release mark. */
export const DeployMarker = createPattern(DeployMarkerView)
