import { createPattern } from './patterns/Pattern'
import { MunicipalSelectionTotalView } from './patterns/views/MunicipalSelectionTotal'

export type { MunicipalSelectionTotalProps } from './patterns/views/MunicipalSelectionTotal'

/** Selection total / Urban services. */
export const MunicipalSelectionTotal = createPattern(MunicipalSelectionTotalView)
