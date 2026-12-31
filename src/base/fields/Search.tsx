import { Icon } from '../icons/Icon'
import { Input } from './Input'
import type { SearchProps } from './types'

/** Enter a search term. */
export function Search(props: SearchProps) {
  return <Input {...props} type="search" icon={<Icon name="search" size={18} />} />
}
