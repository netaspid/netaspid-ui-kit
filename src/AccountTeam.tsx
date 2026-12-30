import { createPattern } from './patterns/Pattern'
import { AccountTeamView } from './patterns/views/AccountTeam'

export type { AccountTeamProps } from './patterns/views/AccountTeam'

/** Client team. */
export const AccountTeam = createPattern(AccountTeamView)
