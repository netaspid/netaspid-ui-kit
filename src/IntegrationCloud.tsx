import { createPattern } from './patterns/Pattern'
import { IntegrationCloudView } from './patterns/views/IntegrationCloud'

export type { IntegrationCloudProps } from './patterns/views/IntegrationCloud'

/** Integration. */
export const IntegrationCloud = createPattern(IntegrationCloudView)
