import { createPattern } from './patterns/Pattern'
import { MunicipalStageRailView } from './patterns/views/MunicipalStageRail'

export type { MunicipalStageRailProps } from './patterns/views/MunicipalStageRail'

/** Transition / Urban services. */
export const MunicipalStageRail = createPattern(MunicipalStageRailView)
