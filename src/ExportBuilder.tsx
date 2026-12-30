import { createPattern } from './patterns/Pattern'
import { ExportBuilderView } from './patterns/views/ExportBuilder'

export type { ExportBuilderProps } from './patterns/views/ExportBuilder'

/** Sample exports. */
export const ExportBuilder = createPattern(ExportBuilderView)
