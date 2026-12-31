import type { ReactNode } from 'react'

/** Dictionary of translated UI strings. */
export type Messages = Readonly<Record<string, string>>

/** Props for LocaleProvider. */
export interface LocaleProviderProps {
  /** Locale identifier used for formatting and the language attribute. */
  locale: string
  /** Translations keyed by the original English text. */
  messages?: Messages
  /** Content rendered inside the component. */
  children: ReactNode
}

export type Substitutions = Readonly<Record<string, string | number>>
