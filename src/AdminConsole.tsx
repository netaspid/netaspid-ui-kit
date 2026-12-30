import { createPattern } from './patterns/Pattern'
import { AdminConsoleView } from './patterns/views/AdminConsole'

export type { AdminConsoleProps } from './patterns/views/AdminConsole'

/** Administration. */
export const AdminConsole = createPattern(AdminConsoleView)
