import { createPattern } from './patterns/Pattern'
import { LicenseTransferView } from './patterns/views/LicenseTransfer'

export type { LicenseTransferProps } from './patterns/views/LicenseTransfer'

/** Ownership transfer / Subscriptions and licences. */
export const LicenseTransfer = createPattern(LicenseTransferView)
