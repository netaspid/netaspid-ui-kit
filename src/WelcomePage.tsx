import { createPattern } from './patterns/Pattern'
import { WelcomePageView } from './patterns/views/WelcomePage'

export type { WelcomePageProps } from './patterns/views/WelcomePage'

/** Greeting. */
export const WelcomePage = createPattern(WelcomePageView)
