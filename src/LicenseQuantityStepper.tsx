import { createPattern } from './patterns/Pattern'
import { LicenseQuantityStepperView } from './patterns/views/LicenseQuantityStepper'

export type { LicenseQuantityStepperProps } from './patterns/views/LicenseQuantityStepper'

/** Package size / Subscriptions and licences. */
export const LicenseQuantityStepper = createPattern(LicenseQuantityStepperView)
