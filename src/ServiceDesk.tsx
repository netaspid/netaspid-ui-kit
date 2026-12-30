import { createPattern } from './patterns/Pattern'
import { ServiceDeskView } from './patterns/views/ServiceDesk'

export type { ServiceDeskProps } from './patterns/views/ServiceDesk'

/** Service centre. */
export const ServiceDesk = createPattern(ServiceDeskView)
