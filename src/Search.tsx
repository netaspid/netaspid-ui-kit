import { Input, type InputProps } from './Input'
import { Icon } from './Icon'
/** Props for Search. */
export type SearchProps = Omit<InputProps, 'type' | 'icon'>
/** Enter a search term. */
export function Search(props: SearchProps) {
  return <Input {...props} type="search" icon={<Icon name="search" size={18} />} />
}
