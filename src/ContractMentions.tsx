import { createPattern } from './patterns/Pattern'
import { ContractMentionsView } from './patterns/views/ContractMentions'

export type { ContractMentionsProps } from './patterns/views/ContractMentions'

/** Editing / Contracts. */
export const ContractMentions = createPattern(ContractMentionsView)
