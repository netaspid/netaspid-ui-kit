import { createPattern } from './patterns/Pattern'
import { UserSwitcherView } from './patterns/views/UserSwitcher'

export type { UserSwitcherProps } from './patterns/views/UserSwitcher'

/** Switch user. */
export const UserSwitcher = createPattern(UserSwitcherView)
