import { Select, type SelectProps } from './Select'
export type AutocompleteProps = SelectProps
export function Autocomplete(props: AutocompleteProps) {
  return <Select placeholder="Введите часть названия" {...props} />
}
