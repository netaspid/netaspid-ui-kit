import { createPattern } from './patterns/Pattern'
import { CustomerPortalView } from './patterns/views/CustomerPortal'

export type { CustomerPortalProps } from './patterns/views/CustomerPortal'

/** Client’s office. */
export const CustomerPortal = createPattern(CustomerPortalView)
