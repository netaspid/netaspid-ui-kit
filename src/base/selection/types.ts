import type { ReactNode, Ref, RefObject } from 'react'
import type { Editable } from '../../hooks/types'
import type { IconName } from '../icons/iconNames'

export interface SelectOptionData {
  value: string
  label: string
  description?: string
  icon?: IconName
  disabled?: boolean
}
export interface SelectOptionProps extends SelectOptionData {
  selected?: boolean
  active?: boolean
  id?: string
  onSelect?: (value: string) => void
  tabIndex?: number
}
export interface OptionButtonProps extends SelectOptionProps {
  ref?: Ref<HTMLButtonElement>
  onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>
}
export interface OptionListProps {
  options: readonly SelectOptionData[]
  label: string
  selected?: readonly string[]
  multiple?: boolean
  onSelect: (value: string) => void
}
export interface ChoiceProps {
  label: string
  options: readonly SelectOptionData[]
  name?: string
  error?: string
  disabled?: boolean
  placeholder?: string
}
export type SelectProps = ChoiceProps & Editable<string>
export type MultiSelectProps = ChoiceProps & Editable<readonly string[], string[]>
export interface AutocompleteProps extends SelectProps {
  id?: string
  ref?: Ref<HTMLInputElement>
  /** Called while typing, independently of the selected key. */
  onInputChange?: (text: string) => void
}
export interface ChoiceFieldProps extends ChoiceProps, OptionListProps {
  selected: readonly string[]
  resetSelection: () => void
}
export interface ListboxProps extends OptionListProps {
  id: string
  active?: SelectOptionData
  virtual?: boolean
  onFocusOption?: (value: string) => void
}
export interface SuggestionPanelProps extends ListboxProps {
  anchor: RefObject<HTMLDivElement | null>
  filterRef?: RefObject<HTMLInputElement | null>
  children?: ReactNode
}
export interface SelectionInputsProps extends Pick<ChoiceProps, 'options' | 'name' | 'disabled'> {
  selected: readonly string[]
}
export interface SearchOptions extends Pick<ChoiceProps, 'options' | 'disabled'> {
  onSelect: (value: string) => void
  selected: readonly string[]
  onClose?: () => void
  resetSelection: () => void
  root: RefObject<HTMLDivElement | null>
}
