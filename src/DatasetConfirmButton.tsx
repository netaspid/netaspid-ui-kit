import { createPattern } from './patterns/Pattern'
import { DatasetConfirmButtonView } from './patterns/views/DatasetConfirmButton'

export type { DatasetConfirmButtonProps } from './patterns/views/DatasetConfirmButton'

/** Confirmation / Data markup. */
export const DatasetConfirmButton = createPattern(DatasetConfirmButtonView)
