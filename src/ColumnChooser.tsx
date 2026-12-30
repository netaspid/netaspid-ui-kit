import { createPattern } from './patterns/Pattern'
import { ColumnChooserView } from './patterns/views/ColumnChooser'

export type { ColumnChooserProps } from './patterns/views/ColumnChooser'

/** Column management. */
export const ColumnChooser = createPattern(ColumnChooserView)
