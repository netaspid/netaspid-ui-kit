import { createPattern } from './patterns/Pattern'
import { MunicipalChangesView } from './patterns/views/MunicipalChanges'

export type { MunicipalChangesProps } from './patterns/views/MunicipalChanges'

/** Change preview / Urban services. */
export const MunicipalChanges = createPattern(MunicipalChangesView)
