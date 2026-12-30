import { createPattern } from './patterns/Pattern'
import { AppLauncherView } from './patterns/views/AppLauncher'

export type { AppLauncherProps } from './patterns/views/AppLauncher'

/** Appendix menu. */
export const AppLauncher = createPattern(AppLauncherView)
