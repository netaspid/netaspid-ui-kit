import { createPattern } from './patterns/Pattern'
import { LogoCloudView } from './patterns/views/LogoCloud'

export type { LogoCloudProps } from './patterns/views/LogoCloud'

/** Network of partners. */
export const LogoCloud = createPattern(LogoCloudView)
