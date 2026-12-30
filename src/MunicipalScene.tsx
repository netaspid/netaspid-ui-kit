import { createPattern } from './patterns/Pattern'
import { MunicipalSceneView } from './patterns/views/MunicipalScene'

export type { MunicipalSceneProps } from './patterns/views/MunicipalScene'

/** Processing of the city application. */
export const MunicipalScene = createPattern(MunicipalSceneView)
