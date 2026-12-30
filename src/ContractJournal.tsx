import { createPattern } from './patterns/Pattern'
import { ContractJournalView } from './patterns/views/ContractJournal'

export type { ContractJournalProps } from './patterns/views/ContractJournal'

/** Route history / Contracts. */
export const ContractJournal = createPattern(ContractJournalView)
