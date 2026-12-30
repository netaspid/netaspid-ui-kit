import { createPattern } from './patterns/Pattern'
import { MunicipalShareView } from './patterns/views/MunicipalShare'

export type { MunicipalShareProps } from './patterns/views/MunicipalShare'

/** Metric breakdown / Urban services. */
export const MunicipalShare = createPattern(MunicipalShareView)
