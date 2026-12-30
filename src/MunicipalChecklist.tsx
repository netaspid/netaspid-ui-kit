import { createPattern } from './patterns/Pattern'
import { MunicipalChecklistView } from './patterns/views/MunicipalChecklist'

export type { MunicipalChecklistProps } from './patterns/views/MunicipalChecklist'

/** Completeness check / Urban services. */
export const MunicipalChecklist = createPattern(MunicipalChecklistView)
