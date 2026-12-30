import { createPattern } from './patterns/Pattern'
import { LibraryValueFieldView } from './patterns/views/LibraryValueField'

export type { LibraryValueFieldProps } from './patterns/views/LibraryValueField'

/** Baseline deviation / Library. */
export const LibraryValueField = createPattern(LibraryValueFieldView)
