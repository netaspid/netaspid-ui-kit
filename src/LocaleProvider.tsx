import { createContext, useContext, useMemo, type ReactNode } from 'react'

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

const defaults = { locale: 'en', translate: (message: string) => message }
const LocaleContext = createContext(defaults)

/** Supply locale and translations to descendant components. */
export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const value = useMemo(() => ({
    locale,
    translate(message: string) {
      return messages && Object.hasOwn(messages, message) ? messages[message] : message
    },
  }), [locale, messages])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

/** Read the active locale and translation function. */
export function useLocale() {
  return useContext(LocaleContext)
}
