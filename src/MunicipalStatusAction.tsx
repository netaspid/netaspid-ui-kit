import { createPattern } from './patterns/Pattern'
import { MunicipalStatusActionView } from './patterns/views/MunicipalStatusAction'

export type { MunicipalStatusActionProps } from './patterns/views/MunicipalStatusAction'

/** Status action / Urban services. */
export const MunicipalStatusAction = createPattern(MunicipalStatusActionView)
