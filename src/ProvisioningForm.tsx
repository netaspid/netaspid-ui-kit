import { createPattern } from './patterns/Pattern'
import { ProvisioningFormView } from './patterns/views/ProvisioningForm'

export type { ProvisioningFormProps } from './patterns/views/ProvisioningForm'

/** Allocation of resources. */
export const ProvisioningForm = createPattern(ProvisioningFormView)
