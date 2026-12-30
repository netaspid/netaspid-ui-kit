import { createContext, useContext, useMemo, type ReactNode } from 'react'

export type Messages = Readonly<Record<string, string>>

export interface LocaleProviderProps {
  locale: string
  messages?: Messages
  children: ReactNode
}

const defaults = { locale: 'en', translate: (message: string) => message }
const LocaleContext = createContext(defaults)

export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const value = useMemo(() => ({
    locale,
    translate(message: string) {
      return messages && Object.hasOwn(messages, message) ? messages[message] : message
    },
  }), [locale, messages])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}
