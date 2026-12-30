import { createPattern } from './patterns/Pattern'
import { ServiceDependencyView } from './patterns/views/ServiceDependency'

export type { ServiceDependencyProps } from './patterns/views/ServiceDependency'

/** Service dependencies. */
export const ServiceDependency = createPattern(ServiceDependencyView)
