import { createPattern } from './patterns/Pattern'
import { MunicipalOwnerView } from './patterns/views/MunicipalOwner'

export type { MunicipalOwnerProps } from './patterns/views/MunicipalOwner'

/** Assignee selection / Urban services. */
export const MunicipalOwner = createPattern(MunicipalOwnerView)
