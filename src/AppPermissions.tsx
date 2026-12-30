import { createPattern } from './patterns/Pattern'
import { AppPermissionsView } from './patterns/views/AppPermissions'

export type { AppPermissionsProps } from './patterns/views/AppPermissions'

/** Access to applications. */
export const AppPermissions = createPattern(AppPermissionsView)
