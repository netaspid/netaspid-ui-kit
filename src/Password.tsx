import { useState } from 'react'
import { Input, type InputProps } from './Input'
import { IconButton } from './IconButton'
export type PasswordProps = Omit<InputProps, 'action' | 'type'>
export function Password(props: PasswordProps) {
  const [visible, setVisible] = useState(false)
  return (
    <Input {...props} type={visible ? 'text' : 'password'}
      action={<IconButton icon={visible ? 'eye-off' : 'contrast'}
        aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
        disabled={props.disabled} onClick={() => setVisible(!visible)} />} />
  )
}
