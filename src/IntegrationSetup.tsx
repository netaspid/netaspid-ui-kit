import { createPattern } from './patterns/Pattern'
import { IntegrationSetupView } from './patterns/views/IntegrationSetup'

export type { IntegrationSetupProps } from './patterns/views/IntegrationSetup'

/** Master of Integrations. */
export const IntegrationSetup = createPattern(IntegrationSetupView)
