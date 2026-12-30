import { createPattern } from './patterns/Pattern'
import { SiteMapView } from './patterns/views/SiteMap'

export type { SiteMapProps } from './patterns/views/SiteMap'

/** Partition map. */
export const SiteMap = createPattern(SiteMapView)
