import { useId, useState } from 'react'
import { useResetRef } from '../../hooks/useFormReset'
import { useValue } from '../../hooks/useValue'
import type {
  DateRange,
  FileUploadProps,
  NumberInputProps,
  RangePickerProps,
  TextAreaProps,
  ValidationProps,
} from './types'

export function useNumberInput({
  id,
  min = 0,
  max = Infinity,
  step = 1,
  value,
  defaultValue = min,
  onChange,
  ref,
}: NumberInputProps) {
  const generated = useId()
  const inputId = id ?? generated
  const [number, change, reset] = useValue({ value, defaultValue, onChange }, min)
  const [draft, setDraft] = useState<string>()
  const inputRef = useResetRef(ref, () => {
    setDraft(undefined)
    reset()
  })
  function update(next: number) {
    setDraft(undefined)
    if (!Number.isFinite(next)) return
    const result = Math.max(min, Math.min(max, next))
    change(result)
  }
  const edit = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.valueAsNumber
    if (Number.isFinite(next) && next >= min && next <= max) update(next)
    else setDraft(event.target.value)
  }
  const finish = () => update(draft ? Number(draft) : number)
  return {
    inputId,
    number,
    draft,
    inputRef,
    edit,
    finish,
    min,
    max,
    step,
    decrease: () => update(number - step),
    increase: () => update(number + step),
  }
}

export function useTextArea(props: TextAreaProps) {
  const { id, maxLength, onChange, ref } = props
  const generated = useId()
  const inputId = id ?? generated
  const [length, setLength] = useState(String(props.defaultValue ?? '').length)
  const [initial] = useState(length)
  const inputRef = useResetRef(ref, () => setLength(initial))
  const count = props.value === undefined ? length : String(props.value).length
  const hint = maxLength === undefined ? undefined : `${count} / ${maxLength}`
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setLength(event.target.value.length)
    onChange?.(event)
  }
  return { inputId, inputRef, hint, handleChange }
}

export function useRangePicker({ start = '', end = '', value, defaultValue, onChange }: RangePickerProps) {
  const id = useId()
  const [[begin, finish], change, reset] = useValue<DateRange>(
    { value, defaultValue, onChange: (next) => onChange?.(...next) },
    [start, end],
  )
  const ref = useResetRef<HTMLDivElement>(undefined, reset)
  const invalid = Boolean(begin && finish && finish < begin)
  const changeStart = (event: React.ChangeEvent<HTMLInputElement>) => change([event.target.value, finish])
  const changeEnd = (event: React.ChangeEvent<HTMLInputElement>) => change([begin, event.target.value])
  return { id, begin, finish, ref, invalid, changeStart, changeEnd }
}

export function useFileUpload({ onChange, ref }: FileUploadProps) {
  const [files, setFiles] = useState<string[]>([])
  const inputRef = useResetRef(ref, () => setFiles([]))
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(Array.from(event.target.files ?? [], (file) => file.name))
    onChange?.(event)
  }
  return { files, inputRef, handleChange }
}

export function useValidation({ value, defaultValue, onChange, ref, validate, ...props }: ValidationProps) {
  const [text, change, reset] = useValue({ value, defaultValue }, '')
  const inputRef = useResetRef(ref, reset)
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    change(event.target.value)
    onChange?.(event)
  }
  return { props, text, inputRef, handleChange, error: validate(text) }
}
