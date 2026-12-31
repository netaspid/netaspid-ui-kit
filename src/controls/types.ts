import type { ReactNode } from 'react'
import type { ButtonProps, MenuItem } from '../base/actions/types'
import type { IconName } from '../base/icons/iconNames'
import type { Editable, HistoryNavigation } from '../hooks/types'

export type VisuallyHiddenProps = { children: ReactNode }

export type FocusRingProps = { children: ReactNode }

export type SkipLinkProps = { label: string; href: `#${string}` }

export type IconLabelProps = { label: string; icon: IconName }

export type PresenceDotProps = { label: string; status: 'online' | 'away' | 'offline' }

export type NotificationDotProps = { label: string; count: number }

export interface Action extends Editable<boolean> {
  label: string
  disabled?: boolean
  icon?: ReactNode
  variant?: ButtonProps['variant']
}

export interface Command {
  label: string
  onRun: (signal: AbortSignal) => Promise<void> | void
  disabled?: boolean
}

export type CopyProps = {
  label: string
  text: string
  onCopy?: (text: string) => Promise<void>
}

export type FeedProps = Choices<number>

export type NoticeProps = Action & { children?: ReactNode }

export type ScoreProps = Editable<number> & { label: string; min?: number; max?: number }

export type NpsScaleProps = Editable<number> & { label: string }

export interface CommandButton extends Omit<ButtonProps, 'children' | 'variant' | 'dangerouslySetInnerHTML'> {
  label: string
}

export interface Choices<T = string> extends Editable<T> {
  label: string
  options: readonly string[]
  disabled?: boolean
}

export type MultiChoiceProps = Choices<readonly string[]>

export type ContextMenuProps = {
  label: string
  items: readonly MenuItem[]
  onSelect: (id: string) => void
  disabled?: boolean
}

export type IconsProps = Editable<IconName> & { label: string; icons: readonly IconName[] }

export type AspectProps = Editable<boolean> & { label: string; children?: ReactNode; ratio?: string }

export type QuoteProps = Editable<boolean> & { label: string; children: ReactNode }

export type KeysProps = { label: string; keys: readonly string[] }

export type MeterProps = {
  label: string
  value: number
  max?: number
  unit?: string
}

export type SampleProps = Editable<number> & {
  label: string
  children?: ReactNode
  property?: 'radius' | 'opacity' | 'size' | 'stroke' | 'gap'
}

export type ComparisonProps = Editable<boolean> & { label: string; before: string; after: string }

export type TotalsProps = Editable<string> & {
  label: string
  items: readonly { name: string; value: number }[]
}

export type IndeterminateProgressProps = { label: string }

export type ProgressRingProps = { label: string; value: number; max?: number }

export interface TextField extends Editable<string> {
  label: string
  disabled?: boolean
  prefix?: ReactNode
  name?: string
  required?: boolean
  validate?: (text: string) => string | undefined
}

export type TextEntryProps = TextField & {
  type?: 'tel' | 'text' | 'email' | 'url' | 'password'
  pattern?: string
}

export type PasswordStrengthProps = TextField & { score: (text: string) => number }

export type DigitsProps = TextField & { length?: number; keypad?: boolean }

export type PinPadProps = TextField & { length?: number }

export type TokensProps = Partial<Choices<readonly string[]>> & { label: string }

export type RepeaterProps = Editable<readonly string[]> & { label: string }

export type FileDropProps = Editable<readonly File[]> & { label: string; disabled?: boolean }

export type SignatureProps = Editable<readonly string[]> & { label: string }

export interface Condition {
  field: string
  operator: string
  value: string
}

export type FilterConditionProps = Editable<Condition> & {
  label: string
  options: readonly string[]
  operators: readonly string[]
}

export interface Quantity extends Editable<number> {
  name?: string
  label: string
  min?: number
  max?: number
  step?: number
  unit?: string
  disabled?: boolean
}

export type Bounds = readonly [number, number]

export type IntervalProps = Omit<Quantity, keyof Editable<number>> & Editable<Bounds>

export type CalendarDayProps = Editable<string> & {
  label: string
  disabled?: boolean
  min?: string
  max?: string
}

export interface Upload {
  id: string
  name: string
  bytes: number
  total: number
  failed?: boolean
}

export type UploadProgressProps = {
  label: string
  files: readonly Upload[]
  onCancel?: (id: string) => void
  onRetry?: (id: string) => void
}

export interface HistoryButtonsProps {
  history: HistoryNavigation
  disabled?: boolean
  variant?: ButtonProps['variant']
}

export type SingleChoiceProps = Choices<string>

export type ChoiceButtonsProps = Choices & { grid?: boolean }
