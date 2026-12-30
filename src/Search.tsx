import { Input, type InputProps } from './Input'
import { Icon } from './Icon'
export type SearchProps = Omit<InputProps, 'type' | 'icon'>
export function Search(props: SearchProps) {
  return <Input {...props} type="search" icon={<Icon name="search" size={18} />} />
}
