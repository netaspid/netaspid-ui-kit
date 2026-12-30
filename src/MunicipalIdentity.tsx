import { createPattern } from './patterns/Pattern'
import { MunicipalIdentityView } from './patterns/views/MunicipalIdentity'

export type { MunicipalIdentityProps } from './patterns/views/MunicipalIdentity'

/** Item details / Urban services. */
export const MunicipalIdentity = createPattern(MunicipalIdentityView)
