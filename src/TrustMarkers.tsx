import { createPattern } from './patterns/Pattern'
import { TrustMarkersView } from './patterns/views/TrustMarkers'

export type { TrustMarkersProps } from './patterns/views/TrustMarkers'

/** Signs of trust. */
export const TrustMarkers = createPattern(TrustMarkersView)
