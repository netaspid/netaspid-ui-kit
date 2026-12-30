import { createPattern } from './patterns/Pattern'
import { DatasetStatusActionView } from './patterns/views/DatasetStatusAction'

export type { DatasetStatusActionProps } from './patterns/views/DatasetStatusAction'

/** Status action / Data markup. */
export const DatasetStatusAction = createPattern(DatasetStatusActionView)
