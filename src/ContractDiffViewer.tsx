import { createPattern } from './patterns/Pattern'
import { ContractDiffViewerView } from './patterns/views/ContractDiffViewer'

export type { ContractDiffViewerProps } from './patterns/views/ContractDiffViewer'

/** Difference / Contracts. */
export const ContractDiffViewer = createPattern(ContractDiffViewerView)
