import { useLocale } from './LocaleProvider'
import { Select, type SelectProps } from './Select'
/** Props for Autocomplete. */
export type AutocompleteProps = SelectProps
/** Filter options by typing and select one. */
export function Autocomplete(props: AutocompleteProps) {
  const { translate: t } = useLocale()
  return <Select placeholder={t('Type part of a name')} {...props} />
}
