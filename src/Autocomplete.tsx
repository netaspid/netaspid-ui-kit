import { useLocale } from './LocaleProvider'
import { Select, type SelectProps } from './Select'
export type AutocompleteProps = SelectProps
export function Autocomplete(props: AutocompleteProps) {
  const { translate: t } = useLocale()
  return <Select placeholder={t('Type part of a name')} {...props} />
}
