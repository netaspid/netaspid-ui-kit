import { useLocale } from './LocaleProvider'
import { useState } from 'react'
import { Input, type InputProps } from './Input'
import { IconButton } from './IconButton'
/** Props for Password. */
export type PasswordProps = Omit<InputProps, 'action' | 'type'>
/** Toggle visibility of a password. */
export function Password(props: PasswordProps) {
  const { translate: t } = useLocale()
  const [visible, setVisible] = useState(false)
  return (
    <Input {...props} type={visible ? 'text' : 'password'}
      action={<IconButton icon={visible ? 'eye-off' : 'contrast'}
        aria-label={visible ? t('Hide password') : t('Show password')}
        disabled={props.disabled} onClick={() => setVisible(!visible)} />} />
  )
}
