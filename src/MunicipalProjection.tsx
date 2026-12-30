import { createPattern } from './patterns/Pattern'
import { MunicipalProjectionView } from './patterns/views/MunicipalProjection'

export type { MunicipalProjectionProps } from './patterns/views/MunicipalProjection'

/** Period forecast / Urban services. */
export const MunicipalProjection = createPattern(MunicipalProjectionView)
