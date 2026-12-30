import { createPattern } from './patterns/Pattern'
import { MunicipalPairView } from './patterns/views/MunicipalPair'

export type { MunicipalPairProps } from './patterns/views/MunicipalPair'

/** Record comparison / Urban services. */
export const MunicipalPair = createPattern(MunicipalPairView)
