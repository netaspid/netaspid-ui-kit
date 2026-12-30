import { createPattern } from './patterns/Pattern'
import { MunicipalValueFieldView } from './patterns/views/MunicipalValueField'

export type { MunicipalValueFieldProps } from './patterns/views/MunicipalValueField'

/** Baseline deviation / Urban services. */
export const MunicipalValueField = createPattern(MunicipalValueFieldView)
