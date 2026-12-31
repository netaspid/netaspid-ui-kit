import { useContext, useMemo } from 'react'
import type { LocaleProviderProps, Substitutions } from './types'
import { LocaleContext, defaults } from './useLocale'

/** Supply locale and translations to descendant components. */
export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const parent = useContext(LocaleContext)
  const value = useMemo(
    () => ({
      locale,
      translate(message: string, values?: Substitutions): string {
        return messages && Object.hasOwn(messages, message)
          ? defaults.translate(messages[message], values)
          : parent.translate(message, values)
      },
    }),
    [locale, messages, parent],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
