import { createPattern } from './patterns/Pattern'
import { ServiceMapView } from './patterns/views/ServiceMap'

export type { ServiceMapProps } from './patterns/views/ServiceMap'

/** Map of services. */
export const ServiceMap = createPattern(ServiceMapView)
