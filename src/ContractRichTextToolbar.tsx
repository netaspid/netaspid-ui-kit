import { createPattern } from './patterns/Pattern'
import { ContractRichTextToolbarView } from './patterns/views/ContractRichTextToolbar'

export type { ContractRichTextToolbarProps } from './patterns/views/ContractRichTextToolbar'

/** Note / Contracts. */
export const ContractRichTextToolbar = createPattern(ContractRichTextToolbarView)
