import type { ComponentPropsWithRef, ReactNode } from 'react'

export type CheckboxProps = ToggleInputProps

interface ToggleInputProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  /** Label for the control. */
  label: string
}

/** Props for ColorPicker. */
export interface ColorPickerProps
  extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'value' | 'defaultValue'> {
  /** Label for the control. */
  label: string
  /** Controlled hexadecimal color. */
  value?: string
  /** Initial color. Defaults to #145BFA. */
  defaultValue?: string
}

/** Props for DatePicker. */
export type DatePickerProps = Omit<InputProps, 'type'>

/** Props for Field. */
export interface FieldProps {
  /** Label for the control. */
  label: string
  /** Help text shown below the control. */
  hint?: ReactNode
  /** Validation message shown in place of the hint. */
  error?: ReactNode
  /** Input identifier used by the label and supporting text. */
  id?: string
  /** Content rendered inside the component. */
  children?: ReactNode
}

/** Props for FileUpload. */
export interface FileUploadProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'value'> {
  /** Label for the control. */
  label: string
}

/** Props for Input. */
export interface InputProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'children'>,
    Pick<FieldProps, 'label' | 'hint' | 'error'> {
  /** Icon displayed with the label. */
  icon?: ReactNode
  /** Action placed after the input. */
  action?: ReactNode
}

/** Props for Mask. */
export interface MaskProps extends Omit<InputProps, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  /** Controlled WWN value. */
  value?: string
  /** Initial value for uncontrolled use. */
  defaultValue?: string
  /** Called with the formatted hexadecimal pairs. */
  onChange?: (value: string) => void
}

/** Props for NumberInput. */
export interface NumberInputProps extends Omit<FieldProps, 'children'> {
  name?: string
  ref?: React.Ref<HTMLInputElement>
  /** Minimum value. Defaults to zero. */
  min?: number
  /** Upper bound. Defaults to Infinity. */
  max?: number
  /** Increment for each step. Defaults to one. */
  step?: number
  /** Current controlled value. */
  value?: number
  /** Initial value for uncontrolled use. */
  defaultValue?: number
  /** Disable user interaction. */
  disabled?: boolean
  /** Called with the new value after a user edit. */
  onChange?: (value: number) => void
}

/** Props for Password. */
export type PasswordProps = Omit<InputProps, 'action' | 'type'>

export type RadioProps = ToggleInputProps

export type DateRange = readonly [start: string, end: string]

export interface RangePickerProps {
  start?: string
  end?: string
  value?: DateRange
  defaultValue?: DateRange
  disabled?: boolean
  names?: readonly [string, string]
  onChange?: (start: string, end: string) => void
}

/** Props for Search. */
export type SearchProps = Omit<InputProps, 'type' | 'icon'>

export type InputValueOptions<T> = Pick<InputProps, 'ref' | 'onChange'> & { value?: T; defaultValue?: T }

/** Props for Slider. */
export interface SliderProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'defaultValue' | 'value'> {
  /** Label for the control. */
  label: string
  /** Current controlled value. */
  value?: number
  /** Initial value. Defaults to 50. */
  defaultValue?: number
  /** Suffix for the displayed value. Defaults to %. */
  unit?: string
}

export type SwitchProps = ToggleInputProps

/** Props for TextArea. */
export interface TextAreaProps
  extends ComponentPropsWithRef<'textarea'>,
    Pick<FieldProps, 'label' | 'error'> {}

/** Props for TimePicker. */
export type TimePickerProps = Omit<InputProps, 'type'>

export interface ValidationProps extends Omit<InputProps, 'error' | 'action' | 'value' | 'defaultValue'> {
  validate: (value: string) => string | undefined
  defaultValue?: string
  value?: string
}
